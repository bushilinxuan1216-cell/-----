import { ArrowRight, Send } from "lucide-react";
import { motion } from "framer-motion";
import { contactLinks, profile } from "../data/portfolio";
import { cardReveal, copyReveal, staggerContainer, titleReveal } from "../utils/motionPresets";

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <motion.div
        className="contact-arc"
        initial={{ opacity: 0, scaleX: 0.16, y: 100 }}
        whileInView={{ opacity: 0.34, scaleX: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="contact-grid-bg" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-shell flex-col justify-center px-6 py-24">
        <motion.div
          className="contact-layout"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={staggerContainer}
        >
          <motion.div className="contact-copy" variants={staggerContainer}>
            <motion.span className="hero-eyebrow" variants={copyReveal}>
              Contact / Next Step
            </motion.span>
            <motion.h2 variants={titleReveal}>让下一次体验升级，从一次对话开始。</motion.h2>
            <motion.p variants={copyReveal}>
              欢迎交流 UI/UX 设计、B 端产品体验、设计系统搭建、AIGC 视觉流程与作品集优化。
            </motion.p>
            <motion.a href={`mailto:${profile.email}`} className="primary-button" variants={cardReveal}>
              发送邮件
              <ArrowRight size={16} />
            </motion.a>
          </motion.div>

          <motion.div className="contact-panel" variants={cardReveal}>
            <motion.div variants={staggerContainer}>
              {contactLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.a key={link.label} href={link.href} className="contact-row group" variants={cardReveal}>
                    <span className="contact-icon">
                      <Icon size={20} />
                    </span>
                    <span>
                      <span>{link.label}</span>
                      <strong>{link.value}</strong>
                    </span>
                  </motion.a>
                );
              })}
            </motion.div>

            <motion.form className="message-box" variants={cardReveal}>
              <label htmlFor="message">留言入口</label>
              <div>
                <input id="message" placeholder="项目合作 / 作品集反馈 / 面试邀约" />
                <button type="button">
                  <Send size={17} />
                  提交
                </button>
              </div>
            </motion.form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
