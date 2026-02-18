'use client';

import {
    SandpackProvider,
    SandpackCodeEditor,
    SandpackPreview,
    SandpackConsole,
    SandpackFileExplorer,
    useSandpack,
} from "@codesandbox/sandpack-react";
import { useState, useCallback } from "react";
import { SNIPPETS, type Snippet } from "../data/snippets";
import { JS_DOCS, type DocTopic } from "../data/jsdocs";
import { CSS_DOCS } from "../data/cssdocs";
import { ANIMATION_DOCS } from "../data/animationdocs";

/* ── Theme (VS Code Dark - B&W) ─────────────────────────── */
const theme = {
    colors: {
        surface1: "#1e1e1e", // Editor bg
        surface2: "#252526", // Side panel bg
        surface3: "#2d2d2d", // Hover/Border
        clickable: "#999",
        base: "#ccc",
        disabled: "#4d4d4d",
        hover: "#e8e8e8",
        accent: "#fff",
        error: "#f44747",
        errorSurface: "#1e1e1e",
    },
    syntax: {
        plain: "#d4d4d4",
        comment: { color: "#6a9955", fontStyle: "italic" as const },
        keyword: "#569cd6",
        tag: "#569cd6",
        punctuation: "#d4d4d4",
        definition: "#dcdcaa",
        property: "#9cdcfe",
        static: "#b5cea8",
        string: "#ce9178",
    },
    font: {
        body: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        mono: '"Cascadia Code", "Fira Code", Consolas, "Courier New", monospace',
        size: "14px",
        lineHeight: "21px",
    },
};

/* ── Initial Sandbox Files ───────────────────────────────── */
const initialFiles: Record<string, string> = {
    "/index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <link rel="stylesheet" href="/styles.css" />
  <title>Digio Study</title>
</head>
<body>
  <div id="app">
    <div class="box"></div>
    <h1>Animação</h1>
    <p>Passe o mouse na caixa acima!</p>
    <button id="btn-animar">Animar via JS</button>
  </div>
  <script src="/index.js"></script>
</body>
</html>`,

    "/index.js": `// Exemplo de Web Animations API (WAAPI)
const btn = document.getElementById("btn-animar");
const box = document.querySelector(".box");

btn.addEventListener("click", () => {
  // Animar rotação e cor
  box.animate([
    { transform: "rotate(0deg)", backgroundColor: "#3498db" },
    { transform: "rotate(360deg)", backgroundColor: "#e74c3c" },
    { transform: "rotate(0deg)", backgroundColor: "#3498db" }
  ], {
    duration: 2000,
    iterations: 1,
    easing: "ease-in-out"
  });
  
  console.log("Animação iniciada via JS!");
});`,

    "/styles.css": `* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  background: #1a1a1a;
  color: #e0e0e0;
  font-family: -apple-system, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

#app {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.box {
  width: 100px;
  height: 100px;
  background-color: #3498db;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.box:hover {
  transform: scale(1.2) rotate(15deg);
}

button {
  padding: 10px 20px;
  background: #252526;
  color: white;
  border: 1px solid #444;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

button:hover {
  background: #333;
}
`,
};

/* ── SVG Icons ───────────────────────────────────────────── */
const Icons = {
    files: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
            <polyline points="13 2 13 9 20 9" />
        </svg>
    ),
    snippets: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
        </svg>
    ),
    book: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
    ),
    plus: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
    ),
    back: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
        </svg>
    ),
    play: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
    ),
    js: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 18l6-6-6-6" />
            <path d="M8 6l-6 6 6 6" />
        </svg>
    ),
    css: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
    ),
    film: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
            <line x1="7" y1="2" x2="7" y2="22" />
            <line x1="17" y1="2" x2="17" y2="22" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <line x1="2" y1="7" x2="7" y2="7" />
            <line x1="2" y1="17" x2="7" y2="17" />
            <line x1="17" y1="17" x2="22" y2="17" />
            <line x1="17" y1="7" x2="22" y2="7" />
        </svg>
    )
};

/* ── Activity Bar ────────────────────────────────────────── */
function ActivityBar({
    active,
    onChange,
}: {
    active: string;
    onChange: (id: string) => void;
}) {
    const items = [
        { id: "explorer", icon: Icons.files, label: "Explorador" },
        { id: "snippets", icon: Icons.snippets, label: "Snippets" },
        { id: "docs", icon: Icons.book, label: "Documentação" },
    ];

    return (
        <div className="w-12 bg-[#333] flex flex-col items-center pt-1 shrink-0 border-r border-[#252526]">
            {items.map((item) => (
                <button
                    key={item.id}
                    onClick={() => onChange(item.id)}
                    title={item.label}
                    className={`w-12 h-11 flex items-center justify-center transition-colors ${active === item.id
                            ? "text-white border-l-2 border-white bg-[#252526]"
                            : "text-[#858585] hover:text-[#ccc] border-l-2 border-transparent"
                        }`}
                >
                    {item.icon}
                </button>
            ))}
        </div>
    );
}

/* ── Explorer Panel ──────────────────────────────────────── */
function ExplorerPanel() {
    const { sandpack } = useSandpack();
    const [newFileName, setNewFileName] = useState("");
    const [showInput, setShowInput] = useState(false);

    const createFile = useCallback(() => {
        if (!newFileName.trim()) return;
        const name = newFileName.startsWith("/") ? newFileName : `/${newFileName}`;
        sandpack.addFile(name, `// ${newFileName}\n`);
        sandpack.setActiveFile(name);
        setNewFileName("");
        setShowInput(false);
    }, [newFileName, sandpack]);

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center justify-between px-4 py-2 text-[11px] text-[#bbb] uppercase tracking-widest font-semibold bg-[#252526]">
                <span>Explorer</span>
                <button
                    onClick={() => setShowInput(!showInput)}
                    className="text-[#858585] hover:text-white transition-colors p-0.5"
                    title="Novo Arquivo"
                >
                    {Icons.plus}
                </button>
            </div>
            {showInput && (
                <div className="px-2 pb-2 bg-[#252526]">
                    <input
                        value={newFileName}
                        onChange={(e) => setNewFileName(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") createFile();
                            if (e.key === "Escape") setShowInput(false);
                        }}
                        placeholder="nome-do-arquivo.js"
                        className="w-full bg-[#3c3c3c] text-[#ccc] text-xs px-2 py-1.5 border border-[#007acc] outline-none font-mono"
                        autoFocus
                    />
                </div>
            )}
            <div className="flex-1 overflow-y-auto bg-[#252526]">
                <SandpackFileExplorer />
            </div>
        </div>
    );
}

/* ── Snippets Panel ──────────────────────────────────────── */
function SnippetsPanel() {
    const { sandpack } = useSandpack();
    const [filter, setFilter] = useState<string | null>(null);

    const categories = [...new Set(SNIPPETS.map((s) => s.category))];
    const filtered = filter
        ? SNIPPETS.filter((s) => s.category === filter)
        : SNIPPETS;

    const loadSnippet = useCallback(
        (snippet: Snippet) => {
            const fileName = `/snippets/${snippet.id}.js`;
            sandpack.addFile(fileName, snippet.code);
            sandpack.setActiveFile(fileName);
        },
        [sandpack]
    );

    return (
        <div className="flex flex-col h-full bg-[#252526]">
            <div className="px-4 py-2 text-[11px] text-[#bbb] uppercase tracking-widest font-semibold">
                Snippets
            </div>
            <div className="px-2 pb-2 flex flex-wrap gap-1 border-b border-[#3c3c3c]">
                <button
                    onClick={() => setFilter(null)}
                    className={`text-[10px] px-2 py-0.5 rounded transition-colors ${filter === null
                            ? "bg-[#007acc] text-white"
                            : "bg-[#3c3c3c] text-[#999] hover:text-white"
                        }`}
                >
                    Todos
                </button>
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`text-[10px] px-2 py-0.5 rounded transition-colors ${filter === cat
                                ? "bg-[#007acc] text-white"
                                : "bg-[#3c3c3c] text-[#999] hover:text-white"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
            <div className="flex-1 overflow-y-auto">
                {filtered.map((snippet) => (
                    <button
                        key={snippet.id}
                        onClick={() => loadSnippet(snippet)}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#2a2d2e] border-b border-[#2d2d2d] transition-colors group"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-[13px] text-[#ccc] group-hover:text-white font-medium">
                                {snippet.name}
                            </span>
                            <span className="text-[#555] group-hover:text-[#888] transition-colors">
                                {Icons.play}
                            </span>
                        </div>
                        <div className="text-[11px] text-[#666] mt-0.5 truncate">
                            {snippet.description}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}

/* ── Docs Panel ──────────────────────────────────────────── */
function DocsPanel() {
    const [selected, setSelected] = useState<DocTopic | null>(null);
    const [docType, setDocType] = useState<"js" | "css" | "anim">("js");

    const currentDocs =
        docType === "js" ? JS_DOCS :
            docType === "css" ? CSS_DOCS :
                ANIMATION_DOCS;

    const categories = [...new Set(currentDocs.map((d) => d.category))];

    // Helper para cor da tag baseada no tipo
    const getTagColor = () => {
        if (docType === 'js') return 'text-yellow-500 bg-yellow-500/20';
        if (docType === 'css') return 'text-blue-500 bg-blue-500/20';
        return 'text-purple-500 bg-purple-500/20';
    }

    if (selected) {
        return (
            <div className="flex flex-col h-full bg-[#252526]">
                <button
                    onClick={() => setSelected(null)}
                    className="flex items-center gap-1.5 px-3 py-2 text-[12px] text-[#999] hover:text-white transition-colors border-b border-[#2d2d2d] bg-[#1e1e1e]"
                >
                    {Icons.back}
                    Voltar
                </button>
                <div className="flex-1 overflow-y-auto px-4 py-4 select-text">
                    <div className="flex items-center gap-2 mb-2">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${getTagColor()}`}>
                            {docType.toUpperCase()}
                        </span>
                        <span className="text-[11px] text-[#666] uppercase tracking-wider font-bold">
                            {selected.category}
                        </span>
                    </div>
                    <h3 className="text-[16px] text-white font-semibold mb-4 border-b border-[#3c3c3c] pb-2">
                        {selected.title}
                    </h3>
                    <pre className="text-[13px] text-[#ccc] leading-[20px] whitespace-pre-wrap font-mono bg-[#1e1e1e] p-3 rounded border border-[#3c3c3c]">
                        {selected.content}
                    </pre>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-[#252526]">
            {/* Doc Type Selector */}
            <div className="flex border-b border-[#3c3c3c]">
                <button
                    onClick={() => setDocType("js")}
                    title="JavaScript"
                    className={`flex-1 py-2 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors border-b-2 ${docType === "js"
                            ? "text-yellow-400 border-yellow-400 bg-[#1e1e1e]"
                            : "text-[#888] border-transparent hover:text-[#ccc] hover:bg-[#2a2d2e]"
                        }`}
                >
                    {Icons.js} JS
                </button>
                <button
                    onClick={() => setDocType("css")}
                    title="CSS"
                    className={`flex-1 py-2 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors border-b-2 ${docType === "css"
                            ? "text-blue-400 border-blue-400 bg-[#1e1e1e]"
                            : "text-[#888] border-transparent hover:text-[#ccc] hover:bg-[#2a2d2e]"
                        }`}
                >
                    {Icons.css} CSS
                </button>
                <button
                    onClick={() => setDocType("anim")}
                    title="Animação"
                    className={`flex-1 py-2 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors border-b-2 ${docType === "anim"
                            ? "text-purple-400 border-purple-400 bg-[#1e1e1e]"
                            : "text-[#888] border-transparent hover:text-[#ccc] hover:bg-[#2a2d2e]"
                        }`}
                >
                    {Icons.film} Anim
                </button>
            </div>

            <div className="flex-1 overflow-y-auto">
                {categories.map((cat) => (
                    <div key={cat}>
                        <div className="px-4 py-1.5 text-[10px] text-[#666] uppercase tracking-wider font-bold bg-[#1e1e1e] border-y border-[#1e1e1e]">
                            {cat}
                        </div>
                        {currentDocs.filter((d) => d.category === cat).map((doc) => (
                            <button
                                key={doc.id}
                                onClick={() => setSelected(doc)}
                                className="w-full text-left px-4 py-2 text-[13px] text-[#bbb] hover:text-white hover:bg-[#2a2d2e] transition-colors border-b border-[#2d2d2d]"
                            >
                                {doc.title}
                            </button>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ── Main IDE Layout (inside SandpackProvider) ───────────── */
function IDELayout() {
    const [activePanel, setActivePanel] = useState("explorer");
    const [showSidebar, setShowSidebar] = useState(true);
    const [bottomTab, setBottomTab] = useState<"preview" | "console">("preview");

    const togglePanel = useCallback(
        (panel: string) => {
            if (activePanel === panel && showSidebar) {
                setShowSidebar(false);
            } else {
                setActivePanel(panel);
                setShowSidebar(true);
            }
        },
        [activePanel, showSidebar]
    );

    return (
        <div className="h-screen w-screen flex flex-col bg-[#1e1e1e] text-[#ccc] overflow-hidden">
            {/* ── Title Bar ── */}
            <div className="h-8 bg-[#323233] flex items-center justify-center text-[12px] text-[#999] border-b border-[#252526] shrink-0 select-none">
                <span className="text-[#ccc] font-medium">Digio Study</span>
                <span className="mx-2 text-[#555]">—</span>
                <span>JavaScript IDE</span>
            </div>

            {/* ── Main Content ── */}
            <div className="flex-1 flex overflow-hidden">
                {/* Activity Bar */}
                <ActivityBar active={activePanel} onChange={togglePanel} />

                {/* Side Panel */}
                {showSidebar && (
                    <div className="w-64 bg-[#252526] border-r border-[#3c3c3c] flex flex-col shrink-0 overflow-hidden">
                        {activePanel === "explorer" && <ExplorerPanel />}
                        {activePanel === "snippets" && <SnippetsPanel />}
                        {activePanel === "docs" && <DocsPanel />}
                    </div>
                )}

                {/* Editor + Preview */}
                <div className="flex-1 flex overflow-hidden bg-[#1e1e1e]">
                    {/* Code Editor */}
                    <div className="flex-1 overflow-hidden min-w-0">
                        <SandpackCodeEditor
                            showTabs
                            showLineNumbers
                            showInlineErrors
                            closableTabs
                            style={{ height: "100%" }}
                        />
                    </div>

                    {/* Preview / Console */}
                    <div className="w-[40%] flex flex-col border-l border-[#3c3c3c] shrink-0 bg-[#1e1e1e]">
                        {/* Tabs */}
                        <div className="flex bg-[#252526] border-b border-[#3c3c3c] shrink-0">
                            <button
                                onClick={() => setBottomTab("preview")}
                                className={`flex-1 py-2 text-[11px] uppercase tracking-wider font-semibold transition-colors border-b-2 ${bottomTab === "preview"
                                        ? "text-white border-white bg-[#1e1e1e]"
                                        : "text-[#666] border-transparent hover:text-[#bbb]"
                                    }`}
                            >
                                Preview
                            </button>
                            <button
                                onClick={() => setBottomTab("console")}
                                className={`flex-1 py-2 text-[11px] uppercase tracking-wider font-semibold transition-colors border-b-2 ${bottomTab === "console"
                                        ? "text-white border-white bg-[#1e1e1e]"
                                        : "text-[#666] border-transparent hover:text-[#bbb]"
                                    }`}
                            >
                                Console
                            </button>
                        </div>
                        {/* Content */}
                        <div className="flex-1 overflow-hidden relative">
                            {bottomTab === "preview" ? (
                                <SandpackPreview
                                    showNavigator={false}
                                    showRefreshButton
                                    style={{ height: "100%" }}
                                />
                            ) : (
                                <SandpackConsole
                                    style={{ height: "100%" }}
                                    showHeader={false}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Status Bar ── */}
            <div className="h-6 bg-[#007acc] text-white flex items-center justify-between px-3 text-[11px] shrink-0 select-none">
                <div className="flex items-center gap-3">
                    <span>main*</span>
                    <span className="opacity-80">Digio Study</span>
                </div>
                <div className="flex items-center gap-3">
                    <span>Ln 1, Col 1</span>
                    <span>UTF-8</span>
                    <span>JavaScript</span>
                </div>
            </div>
        </div>
    );
}

/* ── Exported IDE Component ──────────────────────────────── */
export default function IDE() {
    return (
        <SandpackProvider
            template="vanilla"
            theme={theme}
            files={initialFiles}
            options={{
                visibleFiles: ["/index.js", "/styles.css", "/index.html"],
                activeFile: "/index.js",
            }}
        >
            <IDELayout />
        </SandpackProvider>
    );
}
