import { useState, useRef, useEffect, useCallback } from "react";
import { aiAPI } from "../services/api";

// ─── Storage helpers ──────────────────────────────────────────────────────────
// All sessions stored under one key so they survive before userId resolves
const SESSIONS_KEY = "ai-chat-sessions";
const MAX_SESSIONS = 30;
const MAX_MSGS_PER = 80;

function loadSessions() {
	try { return JSON.parse(localStorage.getItem(SESSIONS_KEY) || "[]"); }
	catch { return []; }
}
function saveSessions(sessions) {
	try { localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions.slice(-MAX_SESSIONS))); } catch {}
}

// ─── Suggestions ─────────────────────────────────────────────────────────────
const SUGGESTIONS = [
	{ icon: "⚛️", text: "Explain Newton's three laws of motion with examples",   cat: "Physics" },
	{ icon: "💾", text: "What is the difference between RAM and ROM?",            cat: "Computer Science" },
	{ icon: "🌿", text: "How does photosynthesis work step by step?",             cat: "Biology" },
	{ icon: "🔁", text: "Explain recursion in programming with a simple example", cat: "Coding" },
	{ icon: "⚔️", text: "What were the main causes of World War 1?",             cat: "History" },
	{ icon: "📈", text: "Help me understand derivatives in calculus",             cat: "Mathematics" },
];

// ─── AI avatar ────────────────────────────────────────────────────────────────
const AiAvatar = ({ size = "md" }) => {
	const cls = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
	return (
		<svg viewBox="0 0 20 20" className={cls} fill="currentColor">
			<path d="M10 2a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L10 14.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L2.818 8.12a.75.75 0 0 1 .416-1.28l4.21-.611L9.327 2.418A.75.75 0 0 1 10 2Z"/>
		</svg>
	);
};

// ─── Typing bubble ────────────────────────────────────────────────────────────
function TypingBubble() {
	return (
		<div className="flex items-start gap-3 msg-enter">
			<div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-sm ring-2 ring-white text-white">
				<AiAvatar />
			</div>
			<div className="flex flex-col gap-1.5">
				<span className="text-[10px] font-semibold uppercase tracking-wide text-violet-500">AI Tutor</span>
				<div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm shadow-sm px-4 py-3.5 flex items-center gap-2">
					<span className="text-xs text-slate-400 italic">Typing</span>
					{[0, 0.2, 0.4].map((d, i) => (
						<span key={i} className="w-2 h-2 rounded-full bg-violet-400 inline-block"
							style={{ animation: `typingDot 1.2s ${d}s ease-in-out infinite` }} />
					))}
				</div>
			</div>
		</div>
	);
}

// ─── Inline markdown ──────────────────────────────────────────────────────────
function renderInline(text) {
	return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) => {
		if (part.startsWith("**") && part.endsWith("**"))
			return <strong key={i} className="font-semibold text-slate-800">{part.slice(2, -2)}</strong>;
		if (part.startsWith("`") && part.endsWith("`"))
			return <code key={i} className="bg-violet-50 text-violet-700 border border-violet-200/70 rounded px-1.5 py-px text-[11px] font-mono">{part.slice(1, -1)}</code>;
		return part;
	});
}

// ─── Block markdown ───────────────────────────────────────────────────────────
function RenderContent({ text }) {
	const blocks = [];
	const lines = text.split("\n");
	let i = 0;
	while (i < lines.length) {
		if (lines[i].startsWith("```")) {
			const lang = lines[i].slice(3).trim();
			const code = [];
			i++;
			while (i < lines.length && !lines[i].startsWith("```")) { code.push(lines[i]); i++; }
			i++;
			blocks.push({ type: "code", lang, code: code.join("\n") });
			continue;
		}
		blocks.push({ type: "line", line: lines[i] });
		i++;
	}
	return (
		<div className="space-y-1.5 text-slate-700 text-sm leading-relaxed">
			{blocks.map((b, bi) => {
				if (b.type === "code") return (
					<div key={bi} className="rounded-xl overflow-hidden my-3 border border-slate-700/30 shadow-sm">
						<div className="bg-[#1e293b] px-4 py-2 text-slate-400 text-[10px] font-mono uppercase tracking-widest">{b.lang || "code"}</div>
						<pre className="bg-[#0f172a] text-slate-100 text-[12px] p-4 overflow-x-auto font-mono leading-relaxed"><code>{b.code}</code></pre>
					</div>
				);
				const { line } = b;
				if (!line.trim()) return <div key={bi} className="h-1.5" />;
				const hm = line.match(/^(#{1,3})\s+(.*)/);
				if (hm) return <p key={bi} className={["text-base font-bold text-slate-900 mt-4","text-sm font-bold text-slate-800 mt-3","text-sm font-semibold text-slate-700 mt-2"][hm[1].length-1]}>{renderInline(hm[2])}</p>;
				const nm = line.match(/^\s*(\d+)[.)]\s+(.*)/);
				if (nm) return <div key={bi} className="flex gap-2.5"><span className="text-violet-500 font-bold text-xs min-w-[1.2rem] mt-0.5">{nm[1]}.</span><span>{renderInline(nm[2])}</span></div>;
				if (/^\s*[-•*]\s/.test(line)) return <div key={bi} className="flex gap-2.5"><span className="text-violet-400 mt-[5px]"><svg viewBox="0 0 6 6" className="w-1.5 h-1.5 fill-current"><circle cx="3" cy="3" r="3"/></svg></span><span>{renderInline(line.replace(/^\s*[-•*]\s/, ""))}</span></div>;
				return <p key={bi}>{renderInline(line)}</p>;
			})}
		</div>
	);
}

// ─── Streaming reveal ─────────────────────────────────────────────────────────
function StreamingContent({ text, onDone }) {
	const [shown, setShown] = useState("");
	const idx = useRef(0);
	useEffect(() => {
		idx.current = 0; setShown("");
		const id = setInterval(() => {
			idx.current += 5;
			if (idx.current >= text.length) { setShown(text); clearInterval(id); onDone?.(); }
			else setShown(text.slice(0, idx.current));
		}, 14);
		return () => clearInterval(id);
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [text]);
	return <RenderContent text={shown} />;
}

// ─── Message bubble ───────────────────────────────────────────────────────────
function MessageBubble({ msg, userName, stream, onStreamDone }) {
	const isUser = msg.role === "user";
	const [copied, setCopied] = useState(false);
	const [done, setDone] = useState(!stream);

	const handleCopy = () => { navigator.clipboard.writeText(msg.content); setCopied(true); setTimeout(() => setCopied(false), 2000); };
	const handleDone = () => { setDone(true); onStreamDone?.(); };

	return (
		<div className={`flex items-start gap-3 msg-enter ${isUser ? "flex-row-reverse" : ""}`}>
			<div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ring-2 ring-white select-none text-white ${isUser ? "bg-gradient-to-br from-sky-500 to-indigo-500" : "bg-gradient-to-br from-violet-500 to-indigo-600"}`}>
				{isUser ? (userName?.charAt(0)?.toUpperCase() || "U") : <AiAvatar />}
			</div>
			<div className={`flex flex-col gap-1.5 max-w-[78%] ${isUser ? "items-end" : "items-start"}`}>
				<span className={`text-[10px] font-semibold uppercase tracking-wide ${isUser ? "text-slate-400" : "text-violet-500"}`}>{isUser ? "You" : "AI Tutor"}</span>
				<div className={`group relative px-4 py-3 rounded-2xl ${isUser ? "bg-gradient-to-br from-sky-500 to-indigo-500 text-white rounded-tr-sm shadow-md shadow-indigo-200/50" : "bg-white border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm"}`}>
					{isUser
						? <p className="text-sm leading-relaxed">{msg.content}</p>
						: stream && !done ? <StreamingContent text={msg.content} onDone={handleDone} /> : <RenderContent text={msg.content} />
					}
					{!isUser && done && (
						<button onClick={handleCopy} className="absolute -bottom-5 right-0 flex items-center gap-1 text-[10px] font-medium opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-violet-600">
							{copied ? <><svg className="w-3 h-3 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/></svg>Copied</> : <><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>Copy</>}
						</button>
					)}
				</div>
			</div>
		</div>
	);
}

// ─── Date separator ───────────────────────────────────────────────────────────
function fmtDate(ts) {
	if (!ts) return "";
	const d = new Date(ts); const now = new Date();
	const diff = new Date(now).setHours(0,0,0,0) - new Date(d).setHours(0,0,0,0);
	if (diff === 0) return "Today";
	if (diff === 86400000) return "Yesterday";
	return d.toLocaleDateString(undefined, { month:"short", day:"numeric" });
}
function DateSep({ label }) {
	return (
		<div className="flex items-center gap-3 py-1 select-none">
			<div className="flex-1 h-px bg-slate-200/80"/>
			<span className="text-[10px] font-medium text-slate-400">{label}</span>
			<div className="flex-1 h-px bg-slate-200/80"/>
		</div>
	);
}

// ─── History panel item ───────────────────────────────────────────────────────
function HistoryItem({ session, active, onClick, onDelete }) {
	const q = session.messages.find(m => m.role === "user");
	const d = fmtDate(session.createdAt);
	return (
		<div
			onClick={onClick}
			className={`group relative flex items-start gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer transition-all ${active ? "bg-violet-50 border border-violet-200" : "hover:bg-slate-100 border border-transparent"}`}
		>
			<div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${active ? "bg-violet-500 text-white" : "bg-slate-200 text-slate-500"}`}>
				<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
			</div>
			<div className="flex-1 min-w-0">
				<p className={`text-xs font-medium truncate leading-snug ${active ? "text-violet-700" : "text-slate-700"}`}>
					{q ? q.content.slice(0, 48) + (q.content.length > 48 ? "…" : "") : "New conversation"}
				</p>
				<p className="text-[10px] text-slate-400 mt-0.5">{d} · {session.messages.filter(m=>m.role==="user").length} Q</p>
			</div>
			<button
				onClick={e => { e.stopPropagation(); onDelete(); }}
				className="opacity-0 group-hover:opacity-100 p-1 rounded text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all flex-shrink-0"
			>
				<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
			</button>
		</div>
	);
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function AiDoubtChat({ user }) {
	// Sessions: [{ id, createdAt, messages: [{role,content,ts}] }]
	const [sessions,     setSessions]     = useState(loadSessions);
	const [activeId,     setActiveId]     = useState(() => { const s = loadSessions(); return s.at(-1)?.id || null; });
	const [input,        setInput]        = useState("");
	const [loading,      setLoading]      = useState(false);
	const [error,        setError]        = useState("");
	const [streamingIdx, setStreamingIdx] = useState(null);
	const [showHistory,  setShowHistory]  = useState(true);

	const bottomRef   = useRef(null);
	const textareaRef = useRef(null);

	// Persist whenever sessions change
	useEffect(() => { saveSessions(sessions); }, [sessions]);

	// Auto-scroll
	useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [sessions, activeId, loading]);

	// Auto-resize textarea
	useEffect(() => {
		const el = textareaRef.current;
		if (!el) return;
		el.style.height = "auto";
		el.style.height = Math.min(el.scrollHeight, 160) + "px";
	}, [input]);

	// Active session's messages
	const activeSession  = sessions.find(s => s.id === activeId) || null;
	const messages       = activeSession?.messages || [];

	// Create a brand-new session
	const startNewSession = useCallback(() => {
		const id = `sess-${Date.now()}`;
		const s  = { id, createdAt: Date.now(), messages: [] };
		setSessions(prev => [...prev, s]);
		setActiveId(id);
		setError("");
		setInput("");
		setStreamingIdx(null);
		setTimeout(() => textareaRef.current?.focus(), 50);
	}, []);

	// Load a past session
	const loadSession = (id) => { setActiveId(id); setError(""); setStreamingIdx(null); };

	// Delete a session
	const deleteSession = (id) => {
		setSessions(prev => prev.filter(s => s.id !== id));
		if (activeId === id) {
			const remaining = sessions.filter(s => s.id !== id);
			setActiveId(remaining.at(-1)?.id || null);
		}
	};

	// Send a message
	const sendMessage = useCallback(async (text) => {
		const content = (text ?? input).trim();
		if (!content || loading) return;

		// Ensure we have an active session
		let sessId = activeId;
		let newSess = null;
		if (!sessId) {
			sessId = `sess-${Date.now()}`;
			newSess = { id: sessId, createdAt: Date.now(), messages: [] };
		}

		const userMsg = { role: "user", content, ts: Date.now() };

		setSessions(prev => {
			const existing = prev.find(s => s.id === sessId);
			if (existing) {
				return prev.map(s => s.id === sessId
					? { ...s, messages: [...s.messages, userMsg].slice(-MAX_MSGS_PER) }
					: s
				);
			}
			return [...prev, { ...newSess, messages: [userMsg] }];
		});
		if (!activeId) setActiveId(sessId);

		setInput("");
		setLoading(true);
		setError("");

		// Build context for API (role + content only)
		const apiHistory = [...(messages), userMsg].map(({ role, content: c }) => ({ role, content: c }));

		try {
			const { data } = await aiAPI.chat(apiHistory);
			const aiMsg = { role: "assistant", content: data.reply, ts: Date.now() };

			setSessions(prev => prev.map(s => {
				if (s.id !== sessId) return s;
				const next = [...s.messages, aiMsg].slice(-MAX_MSGS_PER);
				setStreamingIdx(next.length - 1);
				return { ...s, messages: next };
			}));
		} catch (e) {
			setError(e.response?.data?.message || "Failed to get a response. Please try again.");
		} finally {
			setLoading(false);
			setTimeout(() => textareaRef.current?.focus(), 50);
		}
	}, [input, messages, loading, activeId]);

	const handleKey = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } };

	const qCount  = messages.filter(m => m.role === "user").length;
	const hasChat = messages.length > 0;

	// Build display list with date separators
	const displayItems = [];
	let lastDate = null;
	messages.forEach((msg, i) => {
		const d = fmtDate(msg.ts);
		if (d && d !== lastDate) { displayItems.push({ type:"sep", label:d, key:`sep-${i}` }); lastDate = d; }
		displayItems.push({ type:"msg", msg, i, key:`msg-${i}` });
	});

	return (
		<>
		<style>{`
			.msg-enter { animation: msgIn .26s cubic-bezier(.22,1,.36,1) both; }
			@keyframes msgIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
			@keyframes typingDot { 0%,60%,100%{transform:translateY(0);opacity:.5} 30%{transform:translateY(-5px);opacity:1} }
			.ai-scroll::-webkit-scrollbar{width:4px} .ai-scroll::-webkit-scrollbar-track{background:transparent} .ai-scroll::-webkit-scrollbar-thumb{background:#e2e8f0;border-radius:99px}
		`}</style>

		<div className="flex h-[calc(100vh-7.5rem)] rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white">

			{/* ══════ HISTORY SIDEBAR ══════ */}
			<div className={`flex-shrink-0 flex flex-col border-r border-slate-200 bg-slate-50 transition-all duration-300 ${showHistory ? "w-64" : "w-0 overflow-hidden"}`}>
				{/* Sidebar header */}
				<div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-200 flex-shrink-0">
					<div>
						<h3 className="text-sm font-bold text-slate-800">History</h3>
						<p className="text-[10px] text-slate-400">{sessions.length} session{sessions.length !== 1 ? "s" : ""}</p>
					</div>
					<button
						onClick={startNewSession}
						className="flex items-center gap-1.5 bg-violet-600 hover:bg-violet-700 text-white text-[11px] font-semibold px-2.5 py-1.5 rounded-lg transition-colors"
					>
						<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4"/></svg>
						New
					</button>
				</div>

				{/* Session list */}
				<div className="ai-scroll flex-1 overflow-y-auto px-2 py-2 space-y-1">
					{sessions.length === 0 && (
						<div className="text-center py-10 px-3">
							<div className="w-10 h-10 rounded-xl bg-slate-200 flex items-center justify-center mx-auto mb-2">
								<svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
							</div>
							<p className="text-xs text-slate-400 leading-relaxed">No conversations yet. Start asking questions!</p>
						</div>
					)}
					{[...sessions].reverse().map(s => (
						<HistoryItem
							key={s.id}
							session={s}
							active={s.id === activeId}
							onClick={() => loadSession(s.id)}
							onDelete={() => deleteSession(s.id)}
						/>
					))}
				</div>

				{/* Clear all */}
				{sessions.length > 0 && (
					<div className="px-3 py-2.5 border-t border-slate-200 flex-shrink-0">
						<button
							onClick={() => { setSessions([]); setActiveId(null); localStorage.removeItem(SESSIONS_KEY); }}
							className="w-full flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-400 hover:text-red-500 hover:bg-red-50 py-1.5 rounded-lg transition-all"
						>
							<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
							Clear all history
						</button>
					</div>
				)}
			</div>

			{/* ══════ CHAT PANEL ══════ */}
			<div className="flex flex-col flex-1 min-w-0">

				{/* Header */}
				<header className="relative flex items-center gap-3 px-4 py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 overflow-hidden flex-shrink-0">
					<div className="absolute inset-0 pointer-events-none">
						<div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/5 blur-3xl"/>
					</div>

					{/* Toggle sidebar button */}
					<button
						onClick={() => setShowHistory(v => !v)}
						className="relative w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-all flex-shrink-0"
						title={showHistory ? "Hide history" : "Show history"}
					>
						<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7"/>
						</svg>
					</button>

					<div className="relative w-8 h-8 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center text-white flex-shrink-0">
						<AiAvatar />
					</div>

					<div className="relative flex-1 min-w-0">
						<h2 className="text-white font-semibold text-sm leading-tight">AI Study Assistant</h2>
						<p className="text-white/55 text-[11px] mt-px truncate">
							{qCount > 0 ? `${qCount} question${qCount !== 1 ? "s" : ""} · history saved` : "Powered by Gemini · Ask anything academic"}
						</p>
					</div>

					<div className="relative flex items-center gap-2 flex-shrink-0">
						<div className="hidden sm:flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 border border-white/10">
							<span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"/>
							<span className="text-white/70 text-[11px] font-medium">Online</span>
						</div>
						<button
							onClick={startNewSession}
							className="flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 px-3 py-1.5 text-white/80 hover:text-white text-[11px] font-medium transition-all"
						>
							<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
							<span className="hidden sm:inline">New chat</span>
						</button>
					</div>
				</header>

				{/* Messages */}
				<div className="ai-scroll flex-1 overflow-y-auto px-5 py-6 space-y-6 bg-slate-50/60">

					{/* Empty / welcome */}
					{!hasChat && (
						<div className="flex flex-col items-center gap-7 py-4 max-w-xl mx-auto">
							<div className="relative">
								<div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-xl shadow-violet-200/60">
									<svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="none" stroke="currentColor">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6M9 11h6M9 15h3"/>
									</svg>
								</div>
								<div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow">
									<svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
								</div>
							</div>
							<div className="text-center space-y-1.5">
								<h3 className="text-slate-900 font-bold text-lg tracking-tight">How can I help you?</h3>
								<p className="text-slate-500 text-sm leading-relaxed max-w-sm mx-auto">Ask me anything — concepts, problem-solving, exam prep, or just something you're curious about.</p>
							</div>
							<div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
								{SUGGESTIONS.map(s => (
									<button key={s.text} onClick={() => sendMessage(s.text)}
										className="group flex items-start gap-3 p-3.5 bg-white rounded-xl border border-slate-200/80 hover:border-violet-300 hover:shadow-md hover:shadow-violet-100/60 text-left transition-all duration-200">
										<span className="text-xl flex-shrink-0 mt-0.5">{s.icon}</span>
										<div className="min-w-0">
											<p className="text-xs font-medium text-slate-700 group-hover:text-violet-700 leading-snug transition-colors">{s.text}</p>
											<p className="text-[10px] text-slate-400 mt-1 font-medium">{s.cat}</p>
										</div>
									</button>
								))}
							</div>
						</div>
					)}

					{/* Messages with date separators */}
					{displayItems.map(item =>
						item.type === "sep"
							? <DateSep key={item.key} label={item.label} />
							: <MessageBubble key={item.key} msg={item.msg} userName={user?.name}
								stream={item.i === streamingIdx} onStreamDone={() => setStreamingIdx(null)} />
					)}

					{loading && <TypingBubble />}

					{error && (
						<div className="flex gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mx-auto max-w-lg">
							<div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
								<svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
							</div>
							<div className="flex-1">
								<p className="text-sm font-semibold text-red-700">Request failed</p>
								<p className="text-xs text-red-600 mt-0.5">{error}</p>
								<button onClick={() => { setError(""); sendMessage(messages.at(-1)?.content); }}
									className="mt-2 text-xs font-semibold text-red-600 hover:text-red-800 underline underline-offset-2">Retry →</button>
							</div>
						</div>
					)}

					<div ref={bottomRef} className="h-4" />
				</div>

				{/* Input */}
				<div className="flex-shrink-0 border-t border-slate-200 bg-white/95 backdrop-blur-sm px-4 pt-3 pb-3">
					<div className="flex gap-3 items-end">
						<div className="flex-1 relative">
							<textarea
								ref={textareaRef}
								rows={1}
								value={input}
								onChange={e => setInput(e.target.value)}
								onKeyDown={handleKey}
								placeholder="Ask a question…"
								disabled={loading}
								className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400 focus:bg-white disabled:opacity-50 resize-none overflow-hidden leading-relaxed transition-all"
							/>
							<span className="absolute right-3 bottom-3 text-[10px] text-slate-300 pointer-events-none select-none hidden sm:block">⏎ Enter</span>
						</div>
						<button
							onClick={() => sendMessage()}
							disabled={!input.trim() || loading}
							className="flex-shrink-0 w-[42px] h-[42px] rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shadow-sm hover:shadow-violet-300/60 hover:shadow-md hover:scale-105 active:scale-95 disabled:opacity-30 disabled:hover:scale-100 disabled:cursor-not-allowed transition-all"
						>
							{loading
								? <div className="w-4 h-4 border-[2.5px] border-white/25 border-t-white rounded-full animate-spin"/>
								: <svg className="w-4 h-4 translate-x-px" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"/></svg>
							}
						</button>
					</div>
					<p className="text-center text-[10px] text-slate-400 mt-2.5">AI responses may be inaccurate — verify with your textbook or instructor.</p>
				</div>
			</div>
		</div>
		</>
	);
}
