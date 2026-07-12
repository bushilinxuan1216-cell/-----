import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import BorderGlow from "./BorderGlow";
import { projects } from "../data/portfolio";
import { cardReveal, staggerContainer, titleReveal, visualReveal } from "../utils/motionPresets";

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-wrap deep-section">
      <div className="mx-auto max-w-shell px-6">
        <motion.div
          className="section-heading centered"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          variants={titleReveal}
        >
          <p>Selected Works</p>
          <h2>精选项目</h2>
          <span>以真实实习项目为基础，卡片已接入边缘跟随渐变光效，后续可替换为真实作品截图。</span>
        </motion.div>

        <motion.div
          className="project-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {projects.map((project, index) => (
            <motion.div key={project.slug} className="project-card-shell" variants={cardReveal}>
              <BorderGlow
                className="project-card group"
                edgeSensitivity={24}
                glowColor="270 92 76"
                backgroundColor="#0d0718"
                borderRadius={20}
                glowRadius={36}
                glowIntensity={1.2}
                coneSpread={24}
                colors={["#a855f7", "#f472b6", "#38bdf8"]}
                fillOpacity={0.44}
              >
                <motion.div className="project-visual" variants={visualReveal}>
                  <motion.div
                    className="visual-ray"
                    initial={{ x: 90, y: -40, opacity: 0 }}
                    whileInView={{ x: 0, y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <div className="visual-chip">{project.type}</div>
                  <div className="visual-graph" aria-hidden="true">
                    {[35, 62, 48, 74, 92, 55, 68].map((height, barIndex) => (
                      <motion.span
                        key={barIndex}
                        style={{ height: `${height}%` }}
                        className={barIndex === index + 2 ? "active" : ""}
                        initial={{ scaleY: 0, opacity: 0 }}
                        whileInView={{ scaleY: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.25 + barIndex * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      />
                    ))}
                  </div>
                </motion.div>
                <div className="project-content">
                  <div className="project-meta">
                    <span>{project.year}</span>
                    <Link to={`/projects/${project.slug}`} aria-label={`查看${project.title}`}>
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <strong>{project.result}</strong>
                </div>
              </BorderGlow>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
