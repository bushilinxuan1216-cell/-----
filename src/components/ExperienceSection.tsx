import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { experiences, metrics, profile } from "../data/portfolio";
import { cardReveal, copyReveal, staggerContainer, titleReveal } from "../utils/motionPresets";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-wrap purple-section">
      <div className="mx-auto grid max-w-shell gap-8 px-6 lg:grid-cols-[0.86fr_1.14fr]">
        <motion.aside
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.28 }}
          variants={cardReveal}
          className="profile-panel"
        >
          <motion.div className="profile-rings" variants={copyReveal} />
          <motion.div className="profile-content" variants={staggerContainer}>
            <motion.p className="panel-kicker" variants={copyReveal}>
              About Designer
            </motion.p>
            <motion.h2 variants={titleReveal}>{profile.name}</motion.h2>
            <motion.p className="profile-role" variants={copyReveal}>
              {profile.education}
            </motion.p>
            <motion.p className="profile-bio" variants={copyReveal}>
              专业排名 1/24，GPA 4.02/4.5，拥有两段垂直 UI/UX 实习经历，关注复杂产品中的结构秩序、组件复用与体验效率。
            </motion.p>

            <motion.div className="profile-contact" variants={staggerContainer}>
              {[
                { icon: MapPin, value: profile.location, href: undefined },
                { icon: Phone, value: profile.phone, href: `tel:${profile.phone}` },
                { icon: Mail, value: profile.email, href: `mailto:${profile.email}` },
              ].map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <Icon size={16} />
                    {item.value}
                  </>
                );
                return item.href ? (
                  <motion.a key={item.value} href={item.href} variants={copyReveal}>
                    {content}
                  </motion.a>
                ) : (
                  <motion.span key={item.value} variants={copyReveal}>
                    {content}
                  </motion.span>
                );
              })}
            </motion.div>
          </motion.div>
        </motion.aside>

        <div className="space-y-5">
          <motion.div
            className="metric-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={staggerContainer}
          >
            {metrics.map((metric) => (
              <motion.div key={metric.label} className="glass-metric" variants={cardReveal}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="timeline-panel"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.22 }}
            variants={staggerContainer}
          >
            <motion.div className="section-heading compact" variants={titleReveal}>
              <p>Experience</p>
              <h2>个人经历</h2>
              <span>从 AI 平台到医疗影像系统，围绕真实业务需求完成视觉、交互与落地协同。</span>
            </motion.div>

            <motion.div className="experience-list" variants={staggerContainer}>
              {experiences.map((item, index) => (
                <motion.article key={item.company} className="experience-card" variants={cardReveal}>
                  <div className="experience-index">0{index + 1}</div>
                  <div>
                    <p className="time">{item.time}</p>
                    <h3>{item.company}</h3>
                    <p className="title">{item.title}</p>
                    <div className="tag-row">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="point-list">
                      {item.points.slice(0, 4).map((point) => (
                        <p key={point}>{point}</p>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
