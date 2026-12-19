import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion"
import WebPreview from "./webPreview";

const projects = [
  {
    id: "dice-simulator",
    number: "01",
    title: "Dice Simulator",
    category: "Interactive Tool",
    description:
      "Interactive dice rolling simulator and character generation utilities.",
    url: "https://jaroslawjaniak.github.io/DiceSimulator/",
  },
  {
    id: "encryption",
    number: "02",
    title: "Encryption",
    category: "Cryptography / Text Analysis",
    description:
      "A collection of tools for text analysis, statistical measurements and cryptographic experiments.",
    url: "https://jaroslawjaniak.github.io/encryption/",
  },
  {
    id: "kc-vite-app",
    number: "03",
    title: "KC Vite App",
    category: "Web Application",
    description: "An independent web application project.",
    url: "https://jaroslawjaniak.github.io/kc-vite-app/",
  },
];

function IndexUpload() {
  return (
    <main className="relative isolate w-full overflow-hidden border border-olive-300 bg-olive-100 text-olive-800 shadow-xl">
      <div className="relative space-y-8 p-5 sm:p-8">
        {/* Portfolio Header */}
        <header className="flex flex-col justify-between gap-6 border-b border-olive-300 pb-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-zinc-700">
              Personal Project Index
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-olive-950 sm:text-4xl">
              Selected Projects
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-olive-600">
              A collection of personal web development projects. Explore their
              interfaces and interact with live previews directly within this
              portfolio.
            </p>
          </div>

          {/* Project Counter */}
          <div className="flex shrink-0 items-center gap-3 border border-olive-300 bg-white px-4 py-3 shadow-sm">
            <span className="font-mono text-3xl font-bold tabular-nums text-zinc-700">
              {String(projects.length).padStart(2, "0")}
            </span>

            <div className="border-l border-olive-300 pl-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-olive-800">
                Projects
              </p>
              <p className="text-[10px] uppercase tracking-wider text-olive-500">
                Live previews
              </p>
            </div>
          </div>
        </header>

        {/* Projects */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-olive-300 pb-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-600">
              Project Archive
            </h2>

            <span className="font-mono text-[10px] text-olive-500">
              INDEX / 001-{String(projects.length).padStart(3, "0")}
            </span>
          </div>

          <div className="space-y-3">
            {projects.map((project) => (
              <article key={project.id} className="group">
                <Accordion defaultValue={[]} className="rounded-none border-0">
                  <AccordionItem value={project.id}>
                    {/* Project Header */}
                    <AccordionTrigger className="w-full rounded-none border border-olive-300 bg-white px-4 py-4 text-left shadow-sm transition-all duration-200 hover:border-blue-400 hover:bg-olive-50 sm:px-5">
                      <div className="flex min-w-0 w-full items-center gap-4">
                        {/* Project Number */}
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-blue-200 bg-blue-50 font-mono text-sm font-bold text-zinc-700 transition-colors group-hover:border-blue-400">
                          {project.number}
                        </div>

                        {/* Project Information */}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-olive-900 sm:text-base">
                              {project.title}
                            </h3>

                            <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-700">
                              {project.category}
                            </span>
                          </div>

                          <p className="max-w-3xl text-xs leading-relaxed text-olive-600">
                            {project.description}
                          </p>
                        </div>

                        {/* Preview Label */}
                        <div className="hidden shrink-0 border border-olive-300 bg-olive-50 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-olive-600 transition-colors group-hover:border-blue-300 group-hover:text-zinc-700 sm:block">
                          Live Preview
                        </div>
                      </div>
                    </AccordionTrigger>

                    {/* Preview Content */}
                    <AccordionContent className="rounded-none border-x  border-b border-olive-300 bg-olive-50 p-3 sm:p-5">
                      <div className="space-y-3">
                        {/* Browser-like Frame */}
                        <div className="overflow-hidden border border-olive-300 bg-white shadow-sm">
                          {/* Browser Toolbar */}
                          <div className="flex flex-wrap items-center gap-3 border-b border-olive-300 bg-olive-100 px-3 py-2.5">
                            <div className="flex shrink-0 items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-red-400" />
                              <span className="h-2 w-2 rounded-full bg-amber-400" />
                              <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            </div>

                            <div className="min-w-0 flex-1 border border-olive-300 bg-white px-3 py-1.5">
                              <p className="truncate font-mono text-[10px] text-olive-500">
                                {project.url}
                              </p>
                            </div>

                            <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-zinc-700">
                              Preview
                            </span>
                          </div>

                          {/* Website */}
                          <div className="bg-white">
                            <WebPreview url={project.url} />
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </article>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-olive-300 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-olive-500">
            Personal Development Portfolio
          </span>

          <span className="font-mono text-[10px] text-olive-500">
            React / TypeScript / Vite
          </span>
        </footer>
      </div>
    </main>
  );
}

export default IndexUpload;


