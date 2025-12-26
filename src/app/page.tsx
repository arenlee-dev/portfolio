export default function Home() {
  return (
    <main className="h-screen bg-black text-white">
      <div className="grid h-full grid-cols-[280px_1fr_360px] gap-3 p-3">
        {/* Left sidebar */}
        <aside className="rounded-xl bg-neutral-900 p-4">
          <div className="text-sm font-semibold text-neutral-200">Your Library</div>

          <nav className="mt-4 space-y-2 text-neutral-300">
            <button className="w-full rounded-lg px-3 py-2 text-left hover:bg-neutral-800">
              About Me
            </button>
            <button className="w-full rounded-lg px-3 py-2 text-left hover:bg-neutral-800">
              Experience
            </button>
            <button className="w-full rounded-lg px-3 py-2 text-left hover:bg-neutral-800">
              Projects
            </button>
            <button className="w-full rounded-lg px-3 py-2 text-left hover:bg-neutral-800">
              Contact
            </button>
          </nav>
        </aside>

        {/* Main content */}
        <section className="rounded-xl bg-neutral-900 p-6">
          <div className="text-4xl font-bold">aren</div>
          <div className="mt-1 text-sm text-neutral-400">Spotify-inspired portfolio</div>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Might be interested</h2>
              <button className="text-sm text-neutral-400 hover:text-white">Show all</button>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              {["About Me", "Experience", "Projects"].map((x) => (
                <div
                  key={x}
                  className="rounded-xl bg-neutral-800/60 p-4 hover:bg-neutral-800"
                >
                  <div className="text-sm text-neutral-300">Section</div>
                  <div className="mt-1 text-base font-semibold">{x}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Projects</h2>
              <button className="text-sm text-neutral-400 hover:text-white">Show all</button>
            </div>

            <div className="mt-4 space-y-3">
              {[
                { title: "Toohak Backend", desc: "TypeScript + Express quiz platform API" },
                { title: "Maze Solver", desc: "BFS/DFS in C (COMP2521)" },
                { title: "MATH2089 Notes", desc: "Numerical methods + stats cheat sheets" },
              ].map((p) => (
                <div
                  key={p.title}
                  className="flex items-center justify-between rounded-xl bg-neutral-800/50 px-4 py-3 hover:bg-neutral-800"
                >
                  <div>
                    <div className="font-semibold">{p.title}</div>
                    <div className="text-sm text-neutral-400">{p.desc}</div>
                  </div>
                  <div className="text-sm text-neutral-400">3:24</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right panel */}
        <aside className="rounded-xl bg-neutral-900 p-4">
          <div className="text-sm font-semibold text-neutral-200">Now Playing</div>

          <div className="mt-4 rounded-xl bg-neutral-800/60 p-4">
            <div className="text-xs text-neutral-400">Last played</div>
            <div className="mt-2 text-lg font-semibold">(placeholder)</div>
            <div className="text-sm text-neutral-400">Connect Spotify later</div>

            <button className="mt-4 w-full rounded-lg bg-white px-3 py-2 text-sm font-semibold text-black hover:bg-neutral-200">
              Connect Spotify (later)
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}