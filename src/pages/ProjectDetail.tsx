import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../data/portfolio";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug) ?? projects[0];

  return (
    <main className="min-h-screen bg-radial-grid px-6 py-8 text-mist">
      <section className="mx-auto max-w-shell">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition hover:border-cyan hover:text-cyan"
        >
          <ArrowLeft size={16} />
          返回项目
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="overflow-hidden rounded-[8px] border border-line bg-panel shadow-lift">
            <img className="h-full min-h-[520px] w-full object-cover opacity-80" src={project.image} alt={project.title} />
          </div>
          <div className="flex min-h-[520px] flex-col justify-between border-y border-line py-8">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-cyan">{project.type}</p>
              <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight text-white">{project.title}</h1>
              <p className="mt-8 text-lg leading-8 text-steel">{project.summary}</p>
              <p className="mt-8 border-l border-cyan/50 pl-5 text-xl leading-8 text-white">{project.result}</p>
            </div>
            <div className="mt-12 space-y-4">
              {project.details.map((detail) => (
                <p key={detail} className="rounded-[8px] border border-line bg-white/[0.03] p-4 text-sm leading-7 text-muted">
                  {detail}
                </p>
              ))}
              <a
                href="#"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 text-sm font-semibold text-ink transition hover:bg-white"
              >
                预留详情入口
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
