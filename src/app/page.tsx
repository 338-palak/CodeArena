import CodeEditor from "@/components/CodeEditor";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-white">

      <header className="flex items-center justify-between border-b border-gray-800 px-6 py-4">

        <h1 className="text-2xl font-bold text-violet-400">
          CodeArena
        </h1>

        <span className="text-sm text-gray-400">
          Collaborative Coding Workspace
        </span>

      </header>

      <div className="p-5">

        <div className="rounded-lg border border-gray-800 overflow-hidden">

          <div className="bg-[#161b22] px-4 py-3 text-sm text-gray-300">
            main.py
          </div>

          <CodeEditor />

        </div>

      </div>

    </main>
  );
}