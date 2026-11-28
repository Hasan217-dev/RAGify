
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  FileText,
  MessageSquare,
  Plus,
  Send,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  User,
  LoaderCircle,
  BookOpen,
  Zap,
  Command,
  Trash2,
  RefreshCw,
} from "lucide-react";

type Source = {
  page?: number | string;
  source?: string;
};

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
};

const suggestions = [
  {
    icon: BookOpen,
    title: "Explain the project",
    description: "Understand the project in simple words.",
    prompt: "Explain the project in simple words.",
  },
  {
    icon: FileText,
    title: "System architecture",
    description: "Explore how the system is designed.",
    prompt: "Tell me about the system architecture.",
  },
  {
    icon: Zap,
    title: "Technologies used",
    description: "Discover the technologies in this project.",
    prompt: "Which technologies are used in this project?",
  },
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [error, setError] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text?: string) {
    const userQuestion = (text ?? question).trim();

    if (!userQuestion || loading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: userQuestion,
    };

    setMessages((previous) => [...previous, userMessage]);
    setQuestion("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userQuestion,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.detail || `Server error: ${response.status}`
        );
      }

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.answer || "I couldn't generate an answer.",
        sources: Array.isArray(data.sources) ? data.sources : [],
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";

      setError(
        `${message}. Make sure your FastAPI backend is running on port 8000.`
      );
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function startNewChat() {
    setMessages([]);
    setQuestion("");
    setError("");
    inputRef.current?.focus();
  }

  return (
    <main className="flex h-screen overflow-hidden bg-[#090B14] text-white">

      {/* SIDEBAR */}
      <aside
        className={`${
          sidebarOpen ? "flex w-[270px]" : "hidden"
        } shrink-0 flex-col border-r border-white/[0.07] bg-[#0D101C] transition-all duration-300`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/20">
            <Sparkles size={21} />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight">RAGify</h1>
            <p className="text-[11px] text-gray-500">
              Your AI document assistant
            </p>
          </div>
        </div>

        {/* New chat */}
        <div className="px-4">
          <button
            onClick={startNewChat}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/20 bg-violet-500/10 px-4 py-3 text-sm font-medium text-violet-200 transition hover:bg-violet-500/20"
          >
            <Plus size={17} />
            New conversation
          </button>
        </div>

        {/* Workspace */}
        <div className="mt-9 px-5">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
            Workspace
          </p>

          <div className="flex items-center gap-3 rounded-lg bg-white/[0.05] px-3 py-3 text-sm text-gray-200">
            <FileText size={17} className="text-violet-400" />
            finalyear.pdf
          </div>

          <p className="mt-2 pl-9 text-xs text-gray-500">
            Your knowledge source
          </p>
        </div>

        {/* Recent chats */}
        <div className="mt-9 px-5">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
            Recent chats
          </p>

          {messages.length > 0 ? (
            <div className="flex items-center gap-2">
              <button className="flex min-w-0 flex-1 items-center gap-3 truncate rounded-lg px-3 py-2.5 text-left text-sm text-gray-400 hover:bg-white/[0.04]">
                <MessageSquare size={16} />
                <span className="truncate">
                  {messages[0].content}
                </span>
              </button>

              <button
                onClick={startNewChat}
                title="Clear conversation"
                className="rounded-lg p-2 text-gray-500 hover:bg-white/[0.05] hover:text-red-400"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ) : (
            <p className="px-3 text-xs text-gray-600">
              Your conversations will appear here.
            </p>
          )}
        </div>

        {/* Sidebar bottom */}
        <div className="mt-auto border-t border-white/[0.07] p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600">
              <User size={17} />
            </div>

            <div>
              <p className="text-sm font-medium">
                Personal workspace
              </p>
              <p className="text-[11px] text-gray-500">
                RAGify AI Assistant
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN SECTION */}
      <section className="flex min-w-0 flex-1 flex-col">

        {/* HEADER */}
        <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/[0.07] px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="rounded-lg p-2 text-gray-400 transition hover:bg-white/[0.06] hover:text-white"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? (
                <PanelLeftClose size={19} />
              ) : (
                <PanelLeftOpen size={19} />
              )}
            </button>

            <div>
              <p className="text-sm font-semibold">
                AI Document Chat
              </p>
              <p className="text-[11px] text-gray-500">
                Ask questions about your PDF
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.07] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span className="text-[11px] font-medium text-emerald-300">
              AI Assistant
            </span>
          </div>
        </header>

        {/* CHAT AREA */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto flex min-h-full w-full max-w-4xl flex-col px-5 py-8 sm:px-8">

            {/* WELCOME SCREEN */}
            {messages.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center py-10">

                <div className="mb-7 flex h-[76px] w-[76px] items-center justify-center rounded-[25px] border border-violet-400/20 bg-gradient-to-br from-violet-500/20 to-indigo-500/10 shadow-[0_0_65px_rgba(139,92,246,0.13)]">
                  <Sparkles
                    size={34}
                    className="text-violet-300"
                  />
                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-violet-300">
                  Welcome to RAGify
                </p>

                <h2 className="max-w-2xl text-center text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                  Your documents.
                  <br />
                  <span className="bg-gradient-to-r from-violet-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
                    Now intelligent.
                  </span>
                </h2>

                <p className="mt-5 max-w-lg text-center text-sm leading-7 text-gray-400">
                  Ask anything about your document. RAGify uses
                  AI to find relevant information and give you
                  meaningful answers.
                </p>

                {/* SUGGESTIONS */}
                <div className="mt-12 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                  {suggestions.map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.title}
                        onClick={() => sendMessage(item.prompt)}
                        className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 text-left transition duration-200 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-violet-500/[0.07]"
                      >
                        <Icon
                          size={20}
                          className="mb-5 text-violet-300 transition group-hover:scale-110"
                        />

                        <p className="text-sm font-medium text-gray-200">
                          {item.title}
                        </p>

                        <p className="mt-2 text-xs leading-5 text-gray-500">
                          {item.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-9 flex items-center gap-2 text-[11px] text-gray-600">
                  <FileText size={13} />
                  Currently connected to finalyear.pdf
                </div>
              </div>
            ) : (

              /* CHAT MESSAGES */
              <div className="flex flex-col gap-8">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className="flex gap-3 sm:gap-4"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        message.role === "assistant"
                          ? "bg-gradient-to-br from-violet-500 to-indigo-600"
                          : "border border-white/10 bg-white/[0.07]"
                      }`}
                    >
                      {message.role === "assistant" ? (
                        <Bot size={19} />
                      ) : (
                        <User size={18} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 pt-1">
                      <p className="mb-2 text-xs font-semibold text-gray-300">
                        {message.role === "assistant"
                          ? "RAGify AI"
                          : "You"}
                      </p>

                      <div className="whitespace-pre-wrap text-sm leading-7 text-gray-300">
                        {message.content}
                      </div>

                      {/* SOURCES */}
                      {message.role === "assistant" &&
                        message.sources &&
                        message.sources.length > 0 && (
                          <div className="mt-5 rounded-xl border border-violet-400/15 bg-violet-500/[0.05] p-4">
                            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-violet-200">
                              <BookOpen size={15} />
                              Document sources
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {message.sources.map(
                                (source, index) => (
                                  <span
                                    key={`${source.page}-${index}`}
                                    className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs text-gray-400"
                                  >
                                    <FileText
                                      size={12}
                                      className="mr-1.5 inline"
                                    />
                                    Page {source.page ?? "N/A"}
                                    {source.source
                                      ? ` · ${source.source}`
                                      : ""}
                                  </span>
                                )
                              )}
                            </div>
                          </div>
                        )}
                    </div>
                  </div>
                ))}

                {/* LOADING */}
                {loading && (
                  <div className="flex gap-3 sm:gap-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600">
                      <Bot size={19} />
                    </div>

                    <div className="flex items-center gap-2 pt-2 text-sm text-gray-400">
                      <LoaderCircle
                        size={16}
                        className="animate-spin text-violet-300"
                      />
                      RAGify is thinking...
                    </div>
                  </div>
                )}

                {/* ERROR */}
                {error && (
                  <div className="flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.06] p-4 text-sm leading-6 text-red-300">
                    <RefreshCw
                      size={17}
                      className="mt-1 shrink-0"
                    />
                    <p>{error}</p>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            )}
          </div>
        </div>

        {/* INPUT AREA */}
        <div className="shrink-0 px-4 pb-5 pt-3 sm:px-8">
          <div className="mx-auto max-w-4xl">

            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-3 rounded-2xl border border-white/[0.1] bg-[#111522] p-3 shadow-2xl shadow-black/20 transition focus-within:border-violet-400/40"
            >
              <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300 sm:flex">
                <Command size={18} />
              </div>

              <input
                ref={inputRef}
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask anything about your document..."
                disabled={loading}
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-gray-600 disabled:opacity-50"
              />

              <button
                type="submit"
                disabled={!question.trim() || loading}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/20 transition hover:scale-105 hover:shadow-violet-500/40 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                aria-label="Send message"
              >
                {loading ? (
                  <LoaderCircle
                    size={19}
                    className="animate-spin"
                  />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </form>

            <p className="mt-3 text-center text-[10px] text-gray-600">
              RAGify can make mistakes. Verify important information
              with your document.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
