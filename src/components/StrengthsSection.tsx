import { motion } from "framer-motion";
import { strengths } from "../data/portfolio";
import { cardReveal, staggerContainer, titleReveal, visualReveal } from "../utils/motionPresets";

export default function StrengthsSection() {
  return (
    <section id="strengths" className="section-wrap deep-section">
      <div className="mx-auto max-w-shell px-6">
        <motion.div
          className="section-heading centered"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          variants={titleReveal}
        >
          <p>Capabilities</p>
          <h2>个人优势</h2>
          <span>保留能力卡片结构，但改为参考图中更轻、更亮、更有科技感的黑紫微光卡片。</span>
        </motion.div>

        <motion.div
          className="strength-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          variants={staggerContainer}
        >
          {strengths.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article key={item.title} className="strength-card group" variants={cardReveal}>
                <motion.div className="card-ray" variants={visualReveal} />
                <motion.div
                  className="icon-orb"
                  variants={{
                    hidden: { opacity: 0, scale: 0.5, rotate: -28, filter: "blur(12px)" },
                    visible: {
                      opacity: 1,
                      scale: 1,
                      rotate: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                >
                  <Icon size={22} />
                </motion.div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
