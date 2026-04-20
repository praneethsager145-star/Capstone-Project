import axios from "axios";
import pdfParse from "pdf-parse";
import fs from "fs/promises";

class ResumeAnalyzerService {
	constructor() {
		this.openaiApiKey = process.env.OPENAI_API_KEY;
		this.geminiApiKey = process.env.GEMINI_API_KEY;
		this.huggingfaceApiKey = process.env.HUGGINGFACE_API_KEY;
	}

	// Extract text from PDF
	async extractTextFromPDF(filePath) {
		try {
			const dataBuffer = await fs.readFile(filePath);
			const data = await pdfParse(dataBuffer);
			return data.text;
		} catch (error) {
			console.error("PDF extraction error:", error);
			throw new Error("Failed to extract text from PDF");
		}
	}

	// Validate if document is a resume
	isValidResume(text) {
		if (!text || text.trim().length < 200) {
			return {
				isValid: false,
				reason: "Document is too short to be a resume (minimum 200 characters required)",
			};
		}

		const lowerText = text.toLowerCase();

		// Check for non-resume indicators (research papers, reports, etc.)
		const antiPatterns = [
			/\b(?:abstract|introduction|methodology|literature\s+review|conclusion|references|bibliography)\b/gi,
			/\b(?:research\s+paper|submission\s+id|plagiarism|turnitin|similarity\s+index)\b/gi,
			/\b(?:page\s+\d+\s+of\s+\d+|©|copyright|doi|isbn|issn)\b/gi,
			/\b(?:journal|conference|proceedings|publication|manuscript)\b/gi,
			/\b(?:theorem|hypothesis|experiment|results\s+and\s+discussion)\b/gi,
			/\b(?:invoice|quotation|receipt|purchase\s+order|bill)\b/gi,
			/\b(?:table\s+of\s+contents|appendix|figure\s+\d+|table\s+\d+)\b/gi,
		];

		let antiPatternMatches = 0;
		for (const pattern of antiPatterns) {
			const matches = text.match(pattern);
			if (matches) {
				antiPatternMatches += matches.length;
			}
		}

		// If too many academic/research indicators, reject
		if (antiPatternMatches >= 5) {
			return {
				isValid: false,
				reason: "Document appears to be a research paper, report, or academic document, not a resume. Please upload your CV/Resume.",
			};
		}

		// Check for essential resume sections
		const essentialSections = {
			contactInfo: /\b(?:email|phone|mobile|contact|linkedin|github)\b/i,
			experience:
				/\b(?:experience|work\s+history|employment|professional\s+background|worked\s+at|position|job\s+title)\b/i,
			education:
				/\b(?:education|degree|university|college|bachelor|master|mba|phd|diploma|certification)\b/i,
			skills: /\b(?:skills|competencies|expertise|proficient|technologies|programming|languages)\b/i,
		};

		let sectionMatches = 0;
		const matchedSections = [];

		for (const [section, pattern] of Object.entries(essentialSections)) {
			if (pattern.test(text)) {
				sectionMatches++;
				matchedSections.push(section);
			}
		}

		// Must have at least 3 out of 4 essential resume sections
		if (sectionMatches < 3) {
			return {
				isValid: false,
				reason: `Document is missing essential resume sections. Found: ${
					matchedSections.join(", ") || "none"
				}. A resume must contain sections like Contact Info, Experience, Education, and Skills.`,
			};
		}

		// Check for personal name indicators (resumes typically start with a name)
		const namePattern = /^[A-Z][a-z]+\s+[A-Z][a-z]+/m;
		const hasName = namePattern.test(text.slice(0, 500));

		// Check for career-related keywords
		const careerKeywords = [
			/\b(?:achieved|managed|led|developed|implemented|designed|coordinated|improved)\b/gi,
			/\b(?:years\s+of\s+experience|responsibilities|achievements|projects)\b/gi,
			/\b(?:resume|curriculum\s+vitae|cv)\b/gi,
		];

		let careerKeywordCount = 0;
		for (const pattern of careerKeywords) {
			const matches = text.match(pattern);
			if (matches) {
				careerKeywordCount += matches.length;
			}
		}

		// Final validation score
		let validationScore = sectionMatches * 25; // Max 100 from sections
		if (hasName) validationScore += 10;
		validationScore += Math.min(careerKeywordCount * 5, 20); // Max 20 from keywords

		// Penalty for anti-patterns
		validationScore -= antiPatternMatches * 10;

		if (validationScore < 60) {
			return {
				isValid: false,
				reason: "Document does not appear to be a professional resume. Please upload a CV/Resume containing your work experience, education, skills, and contact information.",
			};
		}

		return {
			isValid: true,
			reason: "Document validated as resume",
		};
	}

	// Analyze resume using AI
	async analyzeResume(text) {
		try {
			// Try OpenAI first if available
			if (this.openaiApiKey) {
				return await this.analyzeWithOpenAI(text);
			}

			// Fallback to Gemini
			if (this.geminiApiKey) {
				return await this.analyzeWithGemini(text);
			}

			// Fallback to local analysis
			return this.analyzeLocally(text);
		} catch (error) {
			console.error("AI analysis error:", error);
			// Fallback to local analysis on error
			return this.analyzeLocally(text);
		}
	}

	// Analyze using OpenAI GPT
	async analyzeWithOpenAI(text) {
		const prompt = this.generateAnalysisPrompt(text);

		try {
			const response = await axios.post(
				"https://api.openai.com/v1/chat/completions",
				{
					model: "gpt-3.5-turbo",
					messages: [
						{
							role: "system",
							content:
								"You are an expert resume analyzer and career counselor. Provide detailed, actionable feedback.",
						},
						{
							role: "user",
							content: prompt,
						},
					],
					temperature: 0.7,
					max_tokens: 2000,
				},
				{
					headers: {
						Authorization: `Bearer ${this.openaiApiKey}`,
						"Content-Type": "application/json",
					},
				}
			);

			const analysis = JSON.parse(
				response.data.choices[0].message.content
			);
			return this.formatAnalysis(analysis);
		} catch (error) {
			console.error(
				"OpenAI API error:",
				error.response?.data || error.message
			);
			throw error;
		}
	}

	// Analyze using Google Gemini
	async analyzeWithGemini(text) {
		const prompt = this.generateAnalysisPrompt(text);

		try {
			const response = await axios.post(
				`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.geminiApiKey}`,
				{
					contents: [
						{
							parts: [
								{
									text: prompt,
								},
							],
						},
					],
				}
			);

			const analysisText =
				response.data.candidates[0].content.parts[0].text;
			const analysis = JSON.parse(analysisText);
			return this.formatAnalysis(analysis);
		} catch (error) {
			console.error(
				"Gemini API error:",
				error.response?.data || error.message
			);
			throw error;
		}
	}

	// Local analysis (rule-based fallback)
	analyzeLocally(text) {
		const analysis = {
			overallScore: this.calculateOverallScore(text),
			strengths: this.identifyStrengths(text),
			weaknesses: this.identifyWeaknesses(text),
			suggestions: this.generateSuggestions(text),
			skills: this.extractSkills(text),
			experience: this.extractExperience(text),
			education: this.extractEducation(text),
			keywords: this.extractKeywords(text),
			formatting: this.assessFormatting(text),
			atsCompatibility: this.assessATSCompatibility(text),
			recommendations: this.generateRecommendations(text),
		};

		return analysis;
	}

	generateAnalysisPrompt(text) {
		return `Analyze the following resume and provide a detailed assessment in JSON format:

Resume Text:
${text}

Please provide analysis in the following JSON structure:
{
  "overallScore": <number 0-100>,
  "strengths": [<list of strengths>],
  "weaknesses": [<list of weaknesses>],
  "suggestions": [<list of actionable suggestions>],
  "skills": {
    "technical": [<list of technical skills>],
    "soft": [<list of soft skills>],
    "languages": [<list of programming/spoken languages>]
  },
  "experience": {
    "totalYears": <number>,
    "roles": [<list of job roles>],
    "companies": [<list of companies>]
  },
  "education": [
    {
      "degree": "<degree name>",
      "institution": "<institution name>",
      "year": "<year>"
    }
  ],
  "keywords": [<list of important keywords>],
  "formatting": {
    "score": <number 0-100>,
    "feedback": "<formatting feedback>"
  },
  "atsCompatibility": {
    "score": <number 0-100>,
    "feedback": "<ATS compatibility feedback>"
  },
  "recommendations": [
    {
      "category": "<category>",
      "priority": "high|medium|low",
      "description": "<recommendation description>"
    }
  ]
}`;
	}

	// Helper methods for local analysis
	calculateOverallScore(text) {
		let score = 50; // Base score

		// Length check
		if (text.length > 800) score += 10;
		if (text.length > 1500) score += 5;

		// Contact information
		if (/\b[\w._%+-]+@[\w.-]+\.[A-Z]{2,}\b/i.test(text)) score += 5;
		if (/\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/.test(text)) score += 5;

		// Education keywords
		if (/bachelor|master|phd|degree|university|college/i.test(text))
			score += 10;

		// Experience keywords
		if (/experience|worked|developed|managed|led|created/i.test(text))
			score += 10;

		// Skills section
		if (/skills|technologies|tools|proficient/i.test(text)) score += 5;

		return Math.min(score, 100);
	}

	identifyStrengths(text) {
		const strengths = [];

		if (/\b\d+\+?\s*years?\s+(?:of\s+)?experience\b/i.test(text)) {
			strengths.push("Clear indication of experience duration");
		}

		if (/(achieved|accomplished|improved|increased|reduced)/i.test(text)) {
			strengths.push("Includes quantifiable achievements");
		}

		if (/bachelor|master|phd|mba/i.test(text)) {
			strengths.push("Strong educational background");
		}

		const techSkills = text.match(
			/(?:javascript|python|java|react|node|angular|vue|typescript|c\+\+|sql|mongodb)/gi
		);
		if (techSkills && techSkills.length > 5) {
			strengths.push("Diverse technical skill set");
		}

		if (text.length > 1200) {
			strengths.push("Comprehensive information provided");
		}

		return strengths.length > 0
			? strengths
			: ["Resume contains basic information"];
	}

	identifyWeaknesses(text) {
		const weaknesses = [];

		if (text.length < 500) {
			weaknesses.push(
				"Resume appears too brief - consider adding more details"
			);
		}

		if (!/\b[\w._%+-]+@[\w.-]+\.[A-Z]{2,}\b/i.test(text)) {
			weaknesses.push("Missing email address");
		}

		if (!/\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/.test(text)) {
			weaknesses.push("Missing phone number");
		}

		if (!/skills|technologies|competencies/i.test(text)) {
			weaknesses.push("No clear skills section identified");
		}

		if (
			!/(achieved|accomplished|improved|increased|reduced|\d+%)/i.test(
				text
			)
		) {
			weaknesses.push("Lacks quantifiable achievements");
		}

		if (weaknesses.length === 0) {
			weaknesses.push("Minor formatting improvements could be made");
		}

		return weaknesses;
	}

	generateSuggestions(text) {
		const suggestions = [];

		suggestions.push("Add a compelling professional summary at the top");
		suggestions.push("Use action verbs to describe your accomplishments");
		suggestions.push("Quantify achievements with numbers and percentages");
		suggestions.push("Tailor your resume to specific job descriptions");
		suggestions.push("Include relevant certifications and courses");
		suggestions.push("Optimize for ATS by using standard section headings");
		suggestions.push("Proofread carefully for grammar and spelling");
		suggestions.push("Keep formatting clean and consistent");

		return suggestions;
	}

	extractSkills(text) {
		const technicalSkills = [];
		const softSkills = [];
		const languages = [];

		// Technical skills patterns
		const techKeywords =
			/\b(?:javascript|python|java|react|angular|vue|node|typescript|sql|mongodb|postgresql|aws|azure|docker|kubernetes|git|html|css|redux|express|django|flask|spring|c\+\+|c#|ruby|php|swift|kotlin|flutter)\b/gi;
		const techMatches = text.match(techKeywords);
		if (techMatches) {
			technicalSkills.push(
				...new Set(
					techMatches.map(
						(s) =>
							s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()
					)
				)
			);
		}

		// Soft skills patterns
		const softKeywords =
			/\b(?:leadership|communication|teamwork|problem-solving|analytical|creative|collaborative|adaptable|organized|detail-oriented)\b/gi;
		const softMatches = text.match(softKeywords);
		if (softMatches) {
			softSkills.push(
				...new Set(
					softMatches.map(
						(s) =>
							s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()
					)
				)
			);
		}

		// Language patterns
		const langKeywords =
			/\b(?:english|spanish|french|german|chinese|japanese|hindi|arabic|portuguese)\b/gi;
		const langMatches = text.match(langKeywords);
		if (langMatches) {
			languages.push(
				...new Set(
					langMatches.map(
						(s) =>
							s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()
					)
				)
			);
		}

		return {
			technical: technicalSkills,
			soft: softSkills,
			languages: languages,
		};
	}

	extractExperience(text) {
		const yearsMatch = text.match(
			/(\d+)\+?\s*(?:years?|yrs?)(?:\s+of)?\s+experience/i
		);
		const totalYears = yearsMatch ? parseInt(yearsMatch[1]) : 0;

		const roles = [];
		const rolePatterns =
			/(?:software engineer|developer|designer|manager|analyst|consultant|architect|lead|senior|junior|intern)/gi;
		const roleMatches = text.match(rolePatterns);
		if (roleMatches) {
			roles.push(
				...new Set(
					roleMatches.map(
						(r) =>
							r.charAt(0).toUpperCase() + r.slice(1).toLowerCase()
					)
				)
			);
		}

		return {
			totalYears,
			roles: roles.slice(0, 5),
			companies: [],
		};
	}

	extractEducation(text) {
		const education = [];
		const degreePattern =
			/(?:bachelor|master|phd|mba|b\.?s\.?|m\.?s\.?|b\.?tech|m\.?tech)(?:\s+(?:of|in|degree))?\s+[\w\s]+/gi;
		const matches = text.match(degreePattern);

		if (matches) {
			matches.forEach((match) => {
				education.push({
					degree: match.trim(),
					institution: "Not specified",
					year: "Not specified",
				});
			});
		}

		return education;
	}

	extractKeywords(text) {
		const words = text.toLowerCase().match(/\b[a-z]{4,}\b/g) || [];
		const wordFreq = {};

		words.forEach((word) => {
			wordFreq[word] = (wordFreq[word] || 0) + 1;
		});

		const sorted = Object.entries(wordFreq)
			.sort((a, b) => b[1] - a[1])
			.slice(0, 15)
			.map(([word]) => word);

		return sorted;
	}

	assessFormatting(text) {
		let score = 50;
		let feedback = [];

		if (text.includes("\n\n")) {
			score += 10;
			feedback.push("Good use of whitespace");
		}

		if (/(?:experience|education|skills|projects)/i.test(text)) {
			score += 20;
			feedback.push("Clear section structure");
		}

		if (text.match(/[A-Z]/g)?.length > text.length * 0.02) {
			score += 10;
			feedback.push("Appropriate capitalization");
		}

		return {
			score: Math.min(score, 100),
			feedback: feedback.join(". ") || "Basic formatting present",
		};
	}

	assessATSCompatibility(text) {
		let score = 60;
		let feedback = [];

		if (/experience|employment|work history/i.test(text)) {
			score += 15;
			feedback.push("Standard section headings used");
		}

		if (!/<[^>]+>/.test(text)) {
			score += 10;
			feedback.push("No complex formatting detected");
		}

		if (!/[^\x00-\x7F]/.test(text)) {
			score += 10;
			feedback.push("Uses standard characters");
		}

		return {
			score: Math.min(score, 100),
			feedback: feedback.join(". ") || "Good ATS compatibility",
		};
	}

	generateRecommendations(text) {
		const recommendations = [];

		recommendations.push({
			category: "Content",
			priority: "high",
			description:
				"Add quantifiable achievements with specific metrics and percentages",
		});

		recommendations.push({
			category: "Skills",
			priority: "high",
			description:
				"Include a dedicated skills section with relevant technical and soft skills",
		});

		recommendations.push({
			category: "Format",
			priority: "medium",
			description: "Use consistent formatting throughout the document",
		});

		recommendations.push({
			category: "Keywords",
			priority: "medium",
			description:
				"Incorporate industry-specific keywords to improve ATS compatibility",
		});

		recommendations.push({
			category: "Length",
			priority: "low",
			description: "Keep resume concise - ideally 1-2 pages",
		});

		return recommendations;
	}

	formatAnalysis(analysis) {
		// Ensure all required fields are present
		return {
			overallScore: analysis.overallScore || 0,
			strengths: analysis.strengths || [],
			weaknesses: analysis.weaknesses || [],
			suggestions: analysis.suggestions || [],
			skills: analysis.skills || {
				technical: [],
				soft: [],
				languages: [],
			},
			experience: analysis.experience || {
				totalYears: 0,
				roles: [],
				companies: [],
			},
			education: analysis.education || [],
			keywords: analysis.keywords || [],
			formatting: analysis.formatting || { score: 0, feedback: "" },
			atsCompatibility: analysis.atsCompatibility || {
				score: 0,
				feedback: "",
			},
			recommendations: analysis.recommendations || [],
		};
	}
}

export default new ResumeAnalyzerService();
