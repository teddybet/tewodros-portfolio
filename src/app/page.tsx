
import Image from "next/image";
import Link from "next/link";
import Surface3D from "@/components/Surface3D";

const github = "https://github.com/teddybet";
const research = `${github}/animal-mnist-public`;

const primaryButton =
  "inline-flex items-center justify-center gap-3 rounded-xl bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-400";

const secondaryButton =
  "inline-flex items-center justify-center gap-3 rounded-xl border border-slate-700 px-6 py-3.5 text-sm font-medium text-slate-200 transition hover:border-blue-400 hover:text-blue-400";

const container = "mx-auto max-w-7xl px-6 sm:px-8";

const skills = [
  {
    number: "01",
    title: "Programming",
    items: ["Python", "R", "SQL", "Java", "MATLAB", "TypeScript"],
  },
  {
    number: "02",
    title: "Machine Learning",
    items: [
      "PyTorch",
      "Scikit-learn",
      "Neural Networks",
      "CNNs",
      "Model Optimization",
      "Model Evaluation",
    ],
  },
  {
    number: "03",
    title: "Applied Mathematics",
    items: [
      "Numerical Analysis",
      "Linear Algebra",
      "Probability",
      "Statistical Inference",
      "Optimization",
      "Mathematical Modeling",
    ],
  },
  {
    number: "04",
    title: "Scientific Computing",
    items: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Maple",
      "Jupyter",
      "Google Colab",
    ],
  },
  {
    number: "05",
    title: "Research Methods",
    items: [
      "Experimental Design",
      "Hypothesis Testing",
      "Confidence Intervals",
      "Robustness Analysis",
      "Reproducibility",
      "Scientific Writing",
    ],
  },
  {
    number: "06",
    title: "Development",
    items: [
      "Git",
      "GitHub",
      "React",
      "Next.js",
      "LaTeX",
      "VS Code",
    ],
  },
];

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="section-label mb-4">{label}</p>

      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-100 sm:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-base leading-8 text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-md border border-slate-800 bg-slate-900/60 px-3 py-1.5 font-mono text-xs text-slate-400"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function Metric({
  value,
  label,
  detail,
}: {
  value: string;
  label: string;
  detail?: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
      <p className="text-3xl font-semibold tracking-tight text-blue-400 sm:text-4xl">
        {value}
      </p>

      <p className="mt-2 text-sm font-medium text-slate-200">
        {label}
      </p>

      {detail && (
        <p className="mt-1 text-xs leading-5 text-slate-500">
          {detail}
        </p>
      )}
    </div>
  );
}

function ResearchFigure({
  file,
  title,
  description,
}: {
  file: string;
  title: string;
  description: string;
}) {
  return (
    <figure className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
      <div className="relative aspect-[16/10] bg-white">
        <Image
          src={`/projects/animal-mnist/${file}`}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain p-3"
        />
      </div>

      <figcaption className="p-5">
        <p className="text-sm font-semibold text-slate-200">
          {title}
        </p>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          {description}
        </p>
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080a0f] text-slate-100">

      {/* NAVIGATION */}

      <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-[#080a0f]/95 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className={`${container} flex min-h-20 flex-wrap items-center justify-between gap-4 py-4`}
        >
          <a href="#" className="text-xl font-semibold tracking-tight">
            Tewodros<span className="text-blue-400">.</span>
          </a>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-slate-400 sm:gap-x-7 sm:text-sm">
            {[
              ["About", "#about"],
              ["Research", "#research"],
              ["Projects", "#projects"],
              ["Experience", "#experience"],
              ["Skills", "#skills"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="transition hover:text-blue-400"
              >
                {label}
              </a>
            ))}
          </div>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-lg border border-slate-700 px-4 py-2 text-sm transition hover:border-blue-400 lg:block"
          >
            View CV
          </a>
        </nav>
      </header>

      {/* HERO */}

      <section className="portfolio-grid hero-glow relative border-b border-slate-800/70">
        <div className={`${container} grid min-h-[760px] items-center gap-12 py-24 lg:grid-cols-[1.15fr_0.85fr]`}>

          <div className="fade-in">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              <span className="text-xs font-medium text-blue-300">
                Data Science · York University
              </span>
            </div>

            <p className="section-label mb-6">
              Research / Mathematics / Computation
            </p>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-6xl xl:text-7xl">
              Exploring intelligence through
              <span className="gradient-text block">
                mathematics and computation.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400">
              I&apos;m Tewodros Tadesse, a Data Science student at
              York University with research interests in machine
              learning, applied mathematics, statistical modeling,
              and scientific computing.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
              My work combines mathematical reasoning, computational
              experimentation, and data-driven analysis to investigate
              complex problems.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#research" className={primaryButton}>
                Explore My Research ↗
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                View Résumé
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-blue-400"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/tewodros-tadesse"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-blue-400"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=teddybet@my.yorku.ca"
                className="transition hover:text-blue-400"
              >
                Email ↗
              </a>
            </div>
          </div>

          <div className="fade-in-delay hidden lg:block">
            <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/40 p-5">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-mono text-xs tracking-widest text-slate-500">
                  COMPUTATIONAL VISUALIZATION
                </p>

                <span className="rounded-md border border-blue-500/20 px-2 py-1 font-mono text-xs text-blue-400">
                  3D
                </span>
              </div>

              <Surface3D />

              <div className="mt-4 border-t border-slate-800 pt-4">
                <p className="font-mono text-xs text-slate-500">
                  Mathematics · Geometry · Numerical Computation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH SUMMARY */}

      <section className="border-b border-slate-800 bg-[#0c1018]">
        <div className={`${container} py-10`}>
          <p className="section-label mb-6">
            Independent Animal-MNIST Research
          </p>

          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              ["39", "Training experiments"],
              ["97.46%", "Mean test accuracy"],
              ["38", "Robustness evaluations"],
              ["36.66%", "Relative error reduction"],
            ].map(([value, label]) => (
              <div key={label} className="border-l border-slate-700 pl-5">
                <p className="text-3xl font-semibold tracking-tight text-blue-400 sm:text-4xl">
                  {value}
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section id="about" className={`${container} py-24 sm:py-32`}>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">

          <div>
            <SectionHeading
              label="01 / About"
              title="Mathematical foundations. Computational exploration."
            />

            <div className="space-y-6 text-base leading-8 text-slate-400">
              <p>
                I am pursuing an Honours Bachelor of Science in Data
                Science at York University, specializing in the
                computation stream. My academic interests lie at the
                intersection of mathematics, statistics, and computer
                science.
              </p>

              <p>
                I am particularly interested in understanding how
                mathematical principles influence machine learning
                algorithms, how computational models generalize to
                unseen data, and how predictive performance can be
                evaluated beyond conventional accuracy metrics.
              </p>

              <p>
                My current work includes independent deep learning
                research, healthcare AI fairness, environmental data
                analysis, and interactive numerical mathematics.
              </p>
            </div>
          </div>

          <div className="space-y-5">

            <div className="glass-panel rounded-2xl p-7">
              <p className="section-label mb-5">Education</p>

              <h3 className="text-xl font-semibold">
                York University
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Honours Bachelor of Science
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Data Science — Computation Stream
              </p>

              <p className="mt-5 font-mono text-xs text-blue-400">
                Expected graduation: 2027
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Toronto, Ontario, Canada
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-7">
              <p className="section-label mb-5">
                Research Interests
              </p>

              <div className="space-y-4 text-sm text-slate-300">
                {[
                  "Machine Learning Theory and Methods",
                  "Neural Network Optimization",
                  "Generalization and Robustness",
                  "Numerical Analysis and Scientific Computing",
                  "Statistical Modeling and Responsible AI",
                ].map((interest) => (
                  <div key={interest} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FLAGSHIP RESEARCH */}

      <section
        id="research"
        className="border-y border-slate-800 bg-[#0b0f17]"
      >
        <div className={`${container} py-24 sm:py-32`}>
          <SectionHeading
            label="02 / Featured Research"
            title="Beyond classification accuracy."
            description="An independent experimental investigation into the relationships between neural network architecture, optimization, generalization, robustness, and computational efficiency."
          />

          <article className="overflow-hidden rounded-3xl border border-slate-800 bg-[#0e1420]">

            <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-2 lg:p-12">

              <div>
                <div className="mb-6 flex flex-wrap gap-3">
                  <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs text-blue-300">
                    Independent Research
                  </span>

                  <span className="rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-400">
                    Preprint · 2026
                  </span>
                </div>

                <h3 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  An Experimental Investigation of Neural Networks
                  on Animal-MNIST
                </h3>

                <p className="mt-5 text-sm text-slate-400">
                  Tewodros Tadesse · York University
                </p>

                <p className="mt-7 text-base leading-8 text-slate-400">
                  This research investigates how architectural
                  choices, optimization algorithms, regularization,
                  and training dataset size influence convolutional
                  neural network performance.
                </p>

                <p className="mt-5 text-base leading-8 text-slate-400">
                  The experimental framework includes controlled
                  comparisons, computational benchmarking,
                  synthetic corruption testing, and statistical
                  validation across five paired random seeds.
                </p>

                <div className="mt-8">
                  <Tags
                    items={[
                      "Python",
                      "PyTorch",
                      "CNN",
                      "Statistical Inference",
                      "Optimization",
                      "Deep Learning",
                    ]}
                  />
                </div>

                <div className="mt-9 flex flex-wrap gap-4">
                  <a
                    href={research}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={primaryButton}
                  >
                    View Research ↗
                  </a>

                  <a
                    href={`${research}/blob/main/notebooks/animal_mnist_experimental_study.ipynb`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={secondaryButton}
                  >
                    Experimental Notebook ↗
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 content-start gap-4">
                <Metric
                  value="97.46%"
                  label="Mean test accuracy"
                  detail="Improved CNN"
                />

                <Metric
                  value="+1.47 pp"
                  label="Accuracy improvement"
                  detail="Across five paired seeds"
                />

                <Metric
                  value="36.66%"
                  label="Relative error reduction"
                  detail="Compared with original CNN"
                />

                <Metric
                  value="39"
                  label="Training experiments"
                  detail="Controlled experimental comparisons"
                />

                <div className="col-span-2 rounded-xl border border-slate-800 bg-slate-950/60 p-6">
                  <p className="section-label mb-4">
                    Statistical Estimation
                  </p>

                  <p className="font-mono text-xl text-slate-200 sm:text-2xl">
                    [1.3023, 1.6377]
                  </p>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    95% paired confidence interval for the mean
                    accuracy improvement, in percentage points.
                  </p>
                </div>
              </div>

            </div>

            {/* RESEARCH RESULTS TABLE */}

            <div className="border-t border-slate-800 p-7 sm:p-10 lg:p-12">
              <p className="section-label mb-6">
                Comparative Experimental Results
              </p>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="border-b border-slate-700 text-slate-400">
                    <tr>
                      <th className="py-4 pr-4 font-medium">Metric</th>
                      <th className="py-4 pr-4 font-medium">Original CNN</th>
                      <th className="py-4 font-medium">Improved CNN</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-800">
                    {[
                      ["Mean test accuracy", "95.99%", "97.46%"],
                      ["Mean validation accuracy", "95.80%", "97.125%"],
                      ["Mean corruption accuracy", "78.693%", "75.255%"],
                      ["Mean training time", "11.60 s", "156.30 s"],
                    ].map(([label, original, improved]) => (
                      <tr key={label}>
                        <td className="py-5 pr-4 text-slate-300">
                          {label}
                        </td>

                        <td className="py-5 pr-4 font-mono text-slate-400">
                          {original}
                        </td>

                        <td className="py-5 font-mono text-slate-200">
                          {improved}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 rounded-xl border-l-2 border-blue-400 bg-blue-500/5 p-6">
                <p className="text-sm font-semibold text-blue-300">
                  Principal Research Finding
                </p>

                <p className="mt-3 text-base leading-7 text-slate-300">
                  Higher classification accuracy does not necessarily
                  imply stronger robustness or computational
                  efficiency. The improved CNN achieved better clean
                  accuracy and data efficiency but required more
                  training time and exhibited greater sensitivity to
                  Gaussian noise.
                </p>
              </div>
            </div>

            {/* SCIENTIFIC FIGURES */}

            <div className="border-t border-slate-800 p-7 sm:p-10 lg:p-12">
              <p className="section-label mb-6">
                Selected Scientific Visualizations
              </p>

              <div className="grid gap-6 md:grid-cols-2">
                <ResearchFigure
                  file="statistical_accuracy_verification.png"
                  title="Statistical Performance Verification"
                  description="Comparison of the original and improved CNN across paired random seeds."
                />

                <ResearchFigure
                  file="robustness_clean_accuracy_tradeoff.png"
                  title="Accuracy and Robustness Trade-offs"
                  description="Analysis of clean classification performance relative to performance under synthetic image corruption."
                />

                <ResearchFigure
                  file="data_efficiency_sample_comparison.png"
                  title="Data Efficiency and Sample Complexity"
                  description="Validation performance across nested, stratified training dataset sizes."
                />

                <ResearchFigure
                  file="architecture_accuracy_complexity.png"
                  title="Architecture and Model Complexity"
                  description="Investigation of classification performance relative to neural network parameter counts."
                />
              </div>

              <p className="mt-8 text-xs leading-6 text-slate-500">
                Research status: Independent, non-peer-reviewed
                preprint. The experiments use a single dataset,
                and the test partition was previously used in
                the preceding collaborative study. Independent
                reproduction has not yet been verified. The complete
                manuscript is preserved separately.
              </p>
            </div>

          </article>
        </div>
      </section>

      {/* SELECTED PROJECTS */}

      <section id="projects" className={`${container} py-24 sm:py-32`}>
        <SectionHeading
          label="03 / Selected Projects"
          title="Research and computational projects."
          description="Selected work spanning responsible artificial intelligence, environmental data science, numerical mathematics, and experimental analysis."
        />

        <div className="grid gap-6 lg:grid-cols-2">

          {/* HEALTHCARE AI */}

          <article className="research-card rounded-2xl p-8">
            <p className="section-label">
              01 / Responsible AI
            </p>

            <div className="my-8 rounded-xl border border-slate-800 bg-slate-950/70 p-6">
              <p className="font-mono text-xs tracking-widest text-slate-500">
                RESEARCH FRAMEWORK
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  "Population Representation",
                  "Algorithmic Fairness",
                  "Statistical Reliability",
                  "Model Governance",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex min-h-20 items-center justify-center rounded-lg border border-blue-500/15 bg-blue-500/5 p-3 text-center text-xs leading-5 text-blue-300"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <h3 className="text-2xl font-semibold tracking-tight">
              Healthcare AI Fairness
            </h3>

            <p className="mt-3 text-sm text-blue-400">
              Industry-Partnered Capstone · Ongoing
            </p>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Leading a university capstone research team
              investigating population representativeness,
              algorithmic fairness, and statistical reliability
              within a healthcare AI context.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              The work includes research planning, requirements
              analysis, statistical evaluation design, and
              responsible AI governance considerations.
            </p>

            <div className="mt-6">
              <Tags
                items={[
                  "Responsible AI",
                  "Statistical Inference",
                  "Fairness",
                  "Research Leadership",
                ]}
              />
            </div>

            <p className="mt-7 border-t border-slate-800 pt-5 text-xs leading-6 text-slate-500">
              Internal project details are not publicly disclosed.
            </p>
          </article>

          {/* SAMAWADA */}

          <article className="research-card rounded-2xl p-8">
            <p className="section-label">
              02 / Environmental Data Science
            </p>

            <div className="my-8 grid grid-cols-2 gap-3">
              <Metric
                value="19"
                label="Complete years"
                detail="Annual rainfall analysis"
              />

              <Metric
                value="365.96"
                label="Mean annual rainfall"
                detail="Millimeters"
              />

              <Metric
                value="49"
                label="Spatial grid cells"
                detail="Satellite precipitation data"
              />

              <Metric
                value="27.96%"
                label="Rainfall variability"
                detail="Coefficient of variation"
              />
            </div>

            <h3 className="text-2xl font-semibold tracking-tight">
              Environmental and Water Resource Analysis
            </h3>

            <p className="mt-3 text-sm text-blue-400">
              Samawada · Volunteer Research
            </p>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              An applied environmental data analysis project
              supporting water resource planning through
              satellite-derived precipitation data, temporal
              analysis, and geospatial methods.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              The analysis examines long-term rainfall variability,
              seasonal patterns, and potential implications for
              water resource planning using NASA GPM IMERG data.
            </p>

            <div className="mt-6">
              <Tags
                items={[
                  "Python",
                  "NASA GPM",
                  "Time Series",
                  "Geospatial Analysis",
                  "Statistics",
                ]}
              />
            </div>

            <p className="mt-7 border-t border-slate-800 pt-5 text-xs leading-6 text-slate-500">
              Precipitation analysis does not independently
              establish groundwater availability or well capacity.
            </p>
          </article>

          {/* LAGRANGE */}

          <article className="research-card overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/9] border-b border-slate-800 bg-black">
              <Image
                src="/projects/lagrange-interpolation.png"
                alt="Interactive Lagrange polynomial interpolation application"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4"
              />
            </div>

            <div className="p-8">
              <p className="section-label">
                03 / Numerical Mathematics
              </p>

              <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                Lagrange Interpolation Explorer
              </h3>

              <p className="mt-3 text-sm text-blue-400">
                Interactive Scientific Computing Application
              </p>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                An interactive numerical analysis application
                adapted from my original Maple project.
                Users can investigate polynomial interpolation,
                basis functions, node placement, and numerical
                approximation error in real time.
              </p>

              <div className="mt-6">
                <Tags
                  items={[
                    "TypeScript",
                    "React",
                    "Math.js",
                    "Recharts",
                    "Numerical Analysis",
                  ]}
                />
              </div>

              <div className="mt-8">
                <Link href="/projects/lagrange" className={primaryButton}>
                  Launch Interactive Demo ↗
                </Link>
              </div>
            </div>
          </article>

          {/* AI-GENERATED CODE */}

          <article className="research-card rounded-2xl p-8">
            <p className="section-label">
              04 / Experimental AI Research
            </p>

            <div className="my-8 rounded-xl border border-slate-800 bg-slate-950/70 p-6">
              <p className="font-mono text-xs tracking-widest text-slate-500">
                LOGICAL ACCURACY
              </p>

              <div className="mt-6 flex items-center gap-4">
                <span className="text-4xl font-semibold text-slate-300 sm:text-5xl">
                  94%
                </span>

                <span className="text-2xl text-slate-600">→</span>

                <span className="text-4xl font-semibold text-blue-400 sm:text-5xl">
                  100%
                </span>
              </div>

              <div className="mt-8 space-y-5">
                <div>
                  <div className="mb-2 flex justify-between text-xs text-slate-400">
                    <span>Simple prompts</span>
                    <span>47 / 50</span>
                  </div>

                  <div className="h-2 rounded-full bg-slate-800">
                    <div className="h-full w-[94%] rounded-full bg-slate-500" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-xs text-slate-400">
                    <span>Detailed prompts</span>
                    <span>50 / 50</span>
                  </div>

                  <div className="h-2 rounded-full bg-slate-800">
                    <div className="h-full w-full rounded-full bg-blue-400" />
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-semibold tracking-tight">
              Reducing Logical Errors in AI-Generated Code
            </h3>

            <p className="mt-3 text-sm text-blue-400">
              Collaborative Experimental Study
            </p>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              A controlled comparison of simple and detailed
              prompts across 50 paired data aggregation tasks,
              evaluating the logical correctness of AI-generated
              Python code against expected outputs.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              My contributions included prompt development,
              experimental execution, output verification,
              error classification, and team coordination.
            </p>

            <div className="mt-6">
              <Tags
                items={[
                  "Python",
                  "Generative AI",
                  "Prompt Design",
                  "Statistical Testing",
                ]}
              />
            </div>
          </article>

        </div>

        {/* FUTURE RESEARCH */}

        <article className="research-card mt-6 rounded-2xl p-8 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="section-label">
                05 / Proposed Research Initiative
              </p>

              <h3 className="mt-5 text-3xl font-semibold">
                AI Friend
              </h3>

              <p className="mt-3 text-sm text-blue-400">
                Concept and Research Planning
              </p>

              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-400">
                A proposed research initiative exploring
                consent-based multimodal personality modeling,
                personalized conversational systems, and
                long-term contextual memory.
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                The proposed framework prioritizes explicit consent,
                privacy, transparency, and responsible interaction
                design. Implementation and experimental validation
                have not yet been completed.
              </p>

              <div className="mt-6">
                <Tags
                  items={[
                    "Multimodal AI",
                    "Personalization",
                    "Conversational Systems",
                    "AI Ethics",
                  ]}
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-6">
              <p className="section-label mb-6">
                Proposed Research Areas
              </p>

              {[
                "Multimodal representation",
                "Contextual memory",
                "Personality modeling",
                "Privacy and consent",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 border-b border-slate-800 py-4 last:border-0"
                >
                  <span className="font-mono text-xs text-blue-400">
                    0{index + 1}
                  </span>

                  <span className="text-sm text-slate-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* EXPERIENCE */}

      <section
        id="experience"
        className="border-y border-slate-800 bg-[#0b0f17]"
      >
        <div className={`${container} py-24 sm:py-32`}>
          <SectionHeading
            label="04 / Experience"
            title="Research, leadership, and applied data science."
          />

          <div className="space-y-6">
            {[
              {
                date: "Fall 2026 — Present",
                role: "Research Team Lead",
                organization: "York University · Healthcare AI Capstone",
                type: "Academic Research",
                description:
                  "Lead a capstone research team investigating healthcare AI fairness, population representativeness, and statistical reliability. Coordinate research planning, requirements analysis, documentation, and the design of statistical evaluation methods.",
                tags: [
                  "Research Leadership",
                  "Responsible AI",
                  "Statistical Evaluation",
                ],
              },
              {
                date: "2026 — Present",
                role: "Volunteer Data Analyst and Researcher",
                organization: "Samawada",
                type: "Applied Research",
                description:
                  "Conduct environmental data analysis supporting water resource planning. Develop reproducible Python workflows, analyze satellite precipitation records, investigate seasonal variability, and communicate findings through scientific visualizations and research presentations.",
                tags: [
                  "Environmental Data",
                  "Python",
                  "Scientific Visualization",
                ],
              },
              {
                date: "Dec 2024 — Feb 2025",
                role: "Survey Data Collection Representative",
                organization: "York Centre Candidate Campaign",
                type: "Field Experience",
                description:
                  "Conducted in-person surveys, collected structured community feedback, and recorded respondent information. Developed practical experience in primary data collection, survey administration, and communication with diverse populations.",
                tags: [
                  "Primary Data Collection",
                  "Survey Administration",
                  "Communication",
                ],
              },
            ].map((experience) => (
              <article
                key={experience.role}
                className="rounded-2xl border border-slate-800 bg-[#0e1420] p-7 sm:p-9"
              >
                <div className="grid gap-6 lg:grid-cols-[0.35fr_1fr]">

                  <div>
                    <p className="font-mono text-xs text-blue-400">
                      {experience.date}
                    </p>

                    <p className="mt-3 text-sm text-slate-500">
                      {experience.type}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {experience.role}
                    </h3>

                    <p className="mt-3 text-sm text-blue-300">
                      {experience.organization}
                    </p>

                    <p className="mt-5 max-w-3xl text-base leading-8 text-slate-400">
                      {experience.description}
                    </p>

                    <div className="mt-6">
                      <Tags items={experience.tags} />
                    </div>
                  </div>

                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL EXPERTISE */}

      <section id="skills" className={`${container} py-24 sm:py-32`}>
        <SectionHeading
          label="05 / Technical Expertise"
          title="A multidisciplinary computational toolkit."
          description="Programming languages, mathematical methods, research techniques, and development tools used across my academic and applied research projects."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <article
              key={skill.title}
              className="research-card rounded-2xl p-7"
            >
              <p className="font-mono text-xs text-blue-400">
                {skill.number}
              </p>

              <h3 className="mt-5 text-xl font-semibold">
                {skill.title}
              </h3>

              <div className="mt-6 space-y-3">
                {skill.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-slate-400"
                  >
                    <span className="h-1 w-1 rounded-full bg-blue-400" />
                    {item}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <section
        id="contact"
        className="hero-glow border-t border-slate-800 bg-[#0b0f17]"
      >
        <div className={`${container} py-24 sm:py-32`}>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">

            <div>
              <p className="section-label mb-5">
                06 / Contact
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Let&apos;s explore
                <span className="gradient-text block">
                  meaningful problems.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-400">
                I am interested in graduate research, machine
                learning, applied mathematics, and opportunities
                to collaborate on computationally challenging
                problems.
              </p>

              <div className="mt-8">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=teddybet@my.yorku.ca"
                  className={primaryButton}
                >
                  Get in Touch ↗
                </a>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-8">
              <h3 className="text-xl font-semibold">
                Tewodros Tadesse
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Data Science · York University
                <br />
                Toronto, Ontario, Canada
              </p>

              <div className="mt-7 divide-y divide-slate-800">
                {[
                  ["Email", "https://mail.google.com/mail/?view=cm&fs=1&to=teddybet@my.yorku.ca"],
                  ["GitHub", github],
                  [
                    "LinkedIn",
                    "https://www.linkedin.com/in/tewodros-tadesse",
                  ],
                  ["Résumé", "/resume.pdf"],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-4 text-sm text-slate-300 transition hover:text-blue-400"
                  >
                    {label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-slate-800 bg-[#080a0f]">
        <div className={`${container} flex flex-col gap-4 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between`}>
          <p>© 2026 Tewodros Tadesse</p>

          <p className="font-mono">
            Data Science · Applied Mathematics · Computation
          </p>

          <a href="#" className="transition hover:text-blue-400">
            Back to top ↑
          </a>
        </div>
      </footer>

    </main>
  );
}
