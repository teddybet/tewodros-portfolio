import Surface3D from "@/components/Surface3D";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="mx-auto flex h-24 max-w-7xl items-center justify-between px-8">
        <a
          href="#"
          className="text-xl font-semibold tracking-tight text-white"
        >
          Tewodros<span className="text-blue-400">.</span>
        </a>

        <div className="flex items-center gap-8 text-sm text-zinc-400">
          <a href="#about" className="transition hover:text-white">
            About
          </a>

          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>

          <a href="#skills" className="transition hover:text-white">
            Skills
          </a>

          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl grid-cols-1 items-center gap-12 px-8 lg:grid-cols-[1.25fr_0.75fr]">
        {/* Left side */}
        <div className="max-w-4xl">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.28em] text-blue-400">
            Data Science · Applied Mathematics · Machine Learning
          </p>

          <h1 className="text-6xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-7xl lg:text-[5.5rem]">
            I build with data,
            <br />
            mathematics &amp;
            <br />
            <span className="text-zinc-500">computation.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
            I&apos;m Tewodros Tadesse, a Data Science student exploring machine
            learning, applied mathematics, numerical methods, and scientific
            computing through practical computational projects.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition hover:bg-zinc-200"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-700 px-7 py-3.5 text-sm font-medium text-white transition hover:border-zinc-500 hover:bg-zinc-900"
            >
              View Résumé
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-8 border-t border-zinc-800 pt-6 text-sm text-zinc-500">
            <span>Python</span>
            <span>R</span>
            <span>SQL</span>
            <span>Numerical Methods</span>
            <span>Scientific Computing</span>
          </div>
        </div>

        {/* Right side visual */}
        <div className="hidden lg:block">
          <Surface3D />
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="border-y border-zinc-900 bg-zinc-950/40"
      >
        <div className="mx-auto grid max-w-7xl gap-16 px-8 py-28 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Section label */}
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-blue-400">
              About
            </p>

            <p className="mt-5 font-mono text-sm leading-6 text-zinc-600">
              Data Science
              <br />
              York University
              <br />
              Toronto, Canada
            </p>
          </div>

          {/* About content */}
          <div>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Exploring the intersection of
              <span className="text-zinc-500">
                {" "}
                data, mathematics, and computation.
              </span>
            </h2>

            <div className="mt-10 grid gap-8 text-base leading-8 text-zinc-400 sm:grid-cols-2">
              <p>
                I&apos;m a Data Science student at York University with
                interests in machine learning, applied mathematics, and
                scientific computing. I enjoy using computation to explore
                mathematical ideas, analyze data, and build tools that turn
                theory into practical results.
              </p>

              <p>
                My current work includes numerical algorithms, physics
                simulations, interactive mathematical applications, and
                experimental analysis of AI-generated code. I&apos;m
                continuing to strengthen my foundations in statistics,
                machine learning, and computational problem solving.
              </p>
            </div>

            {/* Focus areas */}
            <div className="mt-12 border-t border-zinc-800 pt-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-600">
                Areas of Focus
              </p>

              <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm text-zinc-300">
                <span>Machine Learning</span>
                <span>Applied Mathematics</span>
                <span>Scientific Computing</span>
                <span>Numerical Methods</span>
                <span>Data Analysis</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="mx-auto max-w-7xl px-8 py-28">
        <div className="mb-14">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-blue-400">
            Selected Work
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Projects built with mathematics, data, and computation.
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
            A selection of projects exploring numerical methods, scientific
            computing, machine learning, and computational problem solving.
          </p>
        </div>

        {/* PROJECT 01 — Lagrange Interpolation Explorer */}
        <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            {/* Project visual */}
            <div className="border-b border-zinc-800 bg-black p-6 lg:border-b-0 lg:border-r">
              <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
                <img
                  src="/projects/lagrange-interpolation.png"
                  alt="Lagrange interpolation explorer"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            {/* Project information */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-sm text-blue-400">
                    01 / INTERACTIVE MATHEMATICS
                  </span>

                  <span className="text-sm text-zinc-600">
                    Numerical Analysis
                  </span>
                </div>

                <h3 className="text-4xl font-semibold tracking-tight">
                  Lagrange Interpolation Explorer
                </h3>

                <p className="mt-3 font-mono text-sm text-zinc-500">
                  Numerical Analysis · Interactive Web Demo
                </p>

                <p className="mt-7 max-w-xl text-base leading-7 text-zinc-400">
                  A browser-based numerical-analysis application adapted from
                  my original Maple Lagrange interpolation project. The
                  explorer lets users interactively study how polynomial
                  degree, interpolation interval, node placement, and target
                  functions affect Lagrange polynomial approximation and
                  interpolation error.
                </p>

                <p className="mt-5 max-w-xl text-base leading-7 text-zinc-400">
                  Users can select built-in functions or enter their own
                  mathematical expressions, compare the original function with
                  the interpolating polynomial, examine individual Lagrange
                  basis functions, and visualize absolute interpolation error
                  in real time.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {[
                    "TypeScript",
                    "React",
                    "Recharts",
                    "Math.js",
                    "Maple",
                    "Lagrange Interpolation",
                    "Numerical Analysis",
                    "Error Analysis",
                  ].map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <p className="text-sm leading-6 text-zinc-500">
                  Features adjustable polynomial degree, custom mathematical
                  functions, equally spaced interpolation nodes, Lagrange basis
                  visualization, degree animation, live polynomial generation,
                  and maximum-error analysis.
                </p>

                <div className="mt-8">
                  <a
                    href="/projects/lagrange"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-blue-400"
                  >
                    Launch Interactive Demo ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PROJECT 02 — PhysicsPy */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            {/* Project information */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-sm text-blue-400">
                    02 / SCIENTIFIC COMPUTING
                  </span>

                  <span className="text-sm text-zinc-600">
                    Numerical Physics
                  </span>
                </div>

                <h3 className="text-4xl font-semibold tracking-tight">
                  PhysicsPy
                </h3>

                <p className="mt-3 font-mono text-sm text-zinc-500">
                  Numerical Physics Toolkit
                </p>

                <p className="mt-7 max-w-xl text-base leading-7 text-zinc-400">
                  A Python toolkit for solving and visualizing problems in
                  numerical mathematics and physics. The project combines
                  numerical algorithms with simulations from classical
                  mechanics, cosmology, and quantum mechanics.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {[
                    "Python",
                    "NumPy",
                    "Matplotlib",
                    "Numerical Methods",
                    "Physics",
                    "Pytest",
                  ].map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex items-center gap-6 text-sm">
                <a
                  href="https://github.com/teddybet/numerical-physics-toolkit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white transition hover:text-blue-400"
                >
                  View GitHub ↗
                </a>

                <a
                  href="#"
                  className="text-zinc-500 transition hover:text-white"
                >
                  Project Details →
                </a>
              </div>
            </div>

            {/* Project visuals */}
            <div className="relative min-h-[520px] border-t border-zinc-800 bg-black p-6 lg:border-l lg:border-t-0">
              <div className="grid h-full grid-cols-2 gap-4">
                <div className="col-span-2 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
                  <img
                    src="/projects/orbit.png"
                    alt="PhysicsPy planetary orbit simulation"
                    className="h-64 w-full object-contain object-center opacity-90"
                  />
                </div>

                <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
                  <img
                    src="/projects/expansion_history.png"
                    alt="PhysicsPy cosmological expansion history"
                    className="h-48 w-full object-contain object-center opacity-85"
                  />
                </div>

                <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
                  <img
                    src="/projects/particle_in_box_wavefunctions.png"
                    alt="PhysicsPy quantum particle wavefunctions"
                    className="h-48 w-full object-contain object-center opacity-85"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PROJECT 03 — AI-Generated Code Research */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            {/* Project information */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-sm text-blue-400">
                    03 / AI RESEARCH
                  </span>

                  <span className="text-sm text-zinc-600">
                    Data Science
                  </span>
                </div>

                <h3 className="max-w-xl text-4xl font-semibold tracking-tight">
                  Reducing Logical Errors in AI-Generated Code
                </h3>

                <p className="mt-3 font-mono text-sm text-zinc-500">
                  Prompt Design &amp; Statistical Analysis
                </p>

                <p className="mt-7 max-w-xl text-base leading-7 text-zinc-400">
                  A collaborative experimental study investigating whether
                  detailed prompts can reduce logical errors in AI-generated
                  Python code for data aggregation tasks. The study compared
                  simple and detailed prompts across 50 paired tasks and
                  evaluated generated outputs against expected results.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {[
                    "Python",
                    "Pandas",
                    "Prompt Engineering",
                    "Data Analysis",
                    "Statistical Testing",
                    "GenAI",
                  ].map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-10 border-t border-zinc-800 pt-7">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-600">
                    My Contribution
                  </p>

                  <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-400">
                    Prompt development · Experiment execution · Code-output
                    verification · Error classification · Research methodology ·
                    Team coordination · Presentation
                  </p>
                </div>
              </div>
            </div>

            {/* Results dashboard */}
            <div className="border-t border-zinc-800 bg-black p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-blue-400">
                    Experimental Results
                  </p>

                  <div className="mt-8">
                    <div className="flex items-end gap-4">
                      <span className="text-6xl font-semibold tracking-tight text-white sm:text-7xl">
                        94%
                      </span>

                      <span className="pb-2 text-2xl text-zinc-600">→</span>

                      <span className="text-6xl font-semibold tracking-tight text-blue-400 sm:text-7xl">
                        100%
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-zinc-500">
                      Logical accuracy
                    </p>
                  </div>

                  <div className="mt-10 space-y-7">
                    <div>
                      <div className="mb-3 flex items-center justify-between text-sm">
                        <span className="text-zinc-400">Simple Prompt</span>

                        <span className="font-mono text-zinc-500">
                          47 / 50
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-zinc-900">
                        <div className="h-full w-[94%] rounded-full bg-zinc-500" />
                      </div>
                    </div>

                    <div>
                      <div className="mb-3 flex items-center justify-between text-sm">
                        <span className="text-white">Detailed Prompt</span>

                        <span className="font-mono text-blue-400">
                          50 / 50
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-zinc-900">
                        <div className="h-full w-full rounded-full bg-blue-400" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 grid grid-cols-3 border-t border-zinc-800 pt-8">
                  <div>
                    <p className="text-2xl font-semibold text-white">100</p>

                    <p className="mt-2 text-xs text-zinc-600">
                      Code Samples
                    </p>
                  </div>

                  <div className="border-l border-zinc-800 pl-6">
                    <p className="text-2xl font-semibold text-white">
                      6% → 0%
                    </p>

                    <p className="mt-2 text-xs text-zinc-600">
                      Logical Error Rate
                    </p>
                  </div>

                  <div className="border-l border-zinc-800 pl-6">
                    <p className="font-mono text-2xl font-semibold text-blue-400">
                      0.0393
                    </p>

                    <p className="mt-2 text-xs text-zinc-600">p-value</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="border-t border-zinc-900">
        <div className="mx-auto max-w-7xl px-8 py-28">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-blue-400">
                Skills
              </p>

              <p className="mt-5 font-mono text-sm leading-6 text-zinc-600">
                Technical Toolkit
                <br />
                Languages · Methods · Tools
              </p>
            </div>

            <div>
              <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Tools and methods I use to
                <span className="text-zinc-500">
                  {" "}
                  solve computational problems.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400">
                My technical foundation combines programming, data analysis,
                numerical computing, and mathematical problem solving.
              </p>
            </div>
          </div>

          <div className="mt-20 grid border-t border-zinc-800 md:grid-cols-2 lg:grid-cols-4">
            <div className="border-b border-zinc-800 py-8 md:border-r lg:border-b-0 lg:pr-8">
              <span className="font-mono text-xs text-blue-400">01</span>

              <h3 className="mt-6 text-lg font-medium text-white">
                Programming &amp; Data
              </h3>

              <div className="mt-6 space-y-3 text-sm text-zinc-500">
                <p>Python</p>
                <p>R</p>
                <p>SQL</p>
                <p>Java</p>
                <p>MATLAB</p>
              </div>
            </div>

            <div className="border-b border-zinc-800 py-8 md:pl-8 lg:border-b-0 lg:border-r lg:px-8">
              <span className="font-mono text-xs text-blue-400">02</span>

              <h3 className="mt-6 text-lg font-medium text-white">
                Scientific Computing
              </h3>

              <div className="mt-6 space-y-3 text-sm text-zinc-500">
                <p>NumPy</p>
                <p>Matplotlib</p>
                <p>Maple</p>
                <p>Numerical Methods</p>
                <p>Simulation</p>
              </div>
            </div>

            <div className="border-b border-zinc-800 py-8 md:border-r md:pr-8 lg:border-b-0 lg:px-8">
              <span className="font-mono text-xs text-blue-400">03</span>

              <h3 className="mt-6 text-lg font-medium text-white">
                Data Science
              </h3>

              <div className="mt-6 space-y-3 text-sm text-zinc-500">
                <p>Pandas</p>
                <p>Machine Learning</p>
                <p>Statistical Analysis</p>
                <p>Data Visualization</p>
                <p>Data Cleaning</p>
              </div>
            </div>

            <div className="py-8 md:pl-8 lg:pl-8">
              <span className="font-mono text-xs text-blue-400">04</span>

              <h3 className="mt-6 text-lg font-medium text-white">
                Development Tools
              </h3>

              <div className="mt-6 space-y-3 text-sm text-zinc-500">
                <p>Git</p>
                <p>GitHub</p>
                <p>VS Code</p>
                <p>Pytest</p>
                <p>Jupyter</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="border-t border-zinc-900 bg-zinc-950/40"
      >
        <div className="mx-auto max-w-7xl px-8 py-28">
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-blue-400">
                Experience
              </p>

              <p className="mt-5 font-mono text-sm leading-6 text-zinc-600">
                Field Data Collection
                <br />
                Community Research
              </p>
            </div>

            <div>
              <div className="border-t border-zinc-800 pt-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
                      Dec 2024 — Feb 2025
                    </p>

                    <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                      Survey Data Collection Representative
                    </h2>

                    <p className="mt-3 text-base text-zinc-500">
                      York Centre Candidate Campaign · Toronto, Ontario
                    </p>
                  </div>

                  <span className="text-sm text-zinc-600">
                    Field Experience
                  </span>
                </div>

                <div className="mt-10 grid gap-10 sm:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <p className="max-w-2xl text-base leading-8 text-zinc-400">
                      Conducted in-person surveys with residents across the York
                      Centre community to collect information on voting
                      preferences, candidate support, and election-related
                      concerns. Recorded responses carefully and contributed to
                      the collection of structured community feedback for
                      campaign use.
                    </p>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
                      The role provided practical experience with primary data
                      collection, communicating consistently with a diverse
                      population, and gathering information directly from
                      respondents in a real-world setting.
                    </p>
                  </div>

                  <div className="border-l border-zinc-800 pl-8">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-600">
                      Experience Areas
                    </p>

                    <div className="mt-6 space-y-4 text-sm text-zinc-400">
                      <p>Survey Administration</p>
                      <p>Primary Data Collection</p>
                      <p>Accurate Response Recording</p>
                      <p>Community Engagement</p>
                      <p>Field Communication</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="border-t border-zinc-900 bg-zinc-950/40"
      >
        <div className="mx-auto max-w-7xl px-8 py-28">
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-blue-400">
                Contact
              </p>

              <p className="mt-5 font-mono text-sm leading-6 text-zinc-600">
                Toronto, Canada
                <br />
                Open to opportunities
              </p>
            </div>

            <div>
              <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Interested in data, mathematics,
                <span className="text-zinc-500">
                  {" "}
                  and meaningful computational problems.
                </span>
              </h2>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
                I&apos;m interested in opportunities to learn, collaborate, and
                apply data science and computational methods to challenging
                problems.
              </p>

              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-5">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=teddybet@my.yorku.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-zinc-700 pb-1 text-sm font-medium text-white transition hover:border-blue-400 hover:text-blue-400"
                >
                  Email ↗
                </a>

                <a
                  href="https://github.com/teddybet/numerical-physics-toolkit/tree/main/src/physicspy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-zinc-700 pb-1 text-sm font-medium text-white transition hover:border-blue-400 hover:text-blue-400"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/tewodros-tadesse"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-zinc-700 pb-1 text-sm font-medium text-white transition hover:border-blue-400 hover:text-blue-400"
                >
                  LinkedIn ↗
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-zinc-700 pb-1 text-sm font-medium text-white transition hover:border-blue-400 hover:text-blue-400"
                >
                  Résumé ↗
                </a>
              </div>
            </div>
          </div>

          <div className="mt-28 flex flex-col gap-4 border-t border-zinc-800 pt-8 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Tewodros Tolosa</p>

            <p className="font-mono">
              Data Science · Applied Mathematics · Computation
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}