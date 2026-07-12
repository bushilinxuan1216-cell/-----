import { ArrowRight, Layers3, Mail, Phone, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { metrics, profile } from "../data/portfolio";
import { silkyEase } from "../utils/motionPresets";

export default function HeroSection() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 720], [0, 72]);
  const panelY = useTransform(scrollY, [0, 720], [0, -46]);

  return (
    <section id="hero" className="hero-section">
      {profile.heroVideo ? (
        <video
          className="hero-video"
          src={profile.heroVideo}
          poster={profile.heroPoster}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : null}

      <motion.div
        className="hero-bg"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: silkyEase }}
      />
      <motion.div
        className="hero-grid"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.15, ease: silkyEase }}
      />
      <motion.div
        style={{ y: heroY }}
        className="hero-arc"
        initial={{ opacity: 0, scaleX: 0.08, y: 90 }}
        animate={{ opacity: 1, scaleX: 1, y: 0 }}
        transition={{ duration: 1.8, delay: 0.38, ease: silkyEase }}
      />
      <motion.div
        style={{ y: panelY }}
        className="hero-orb hero-orb-left"
        initial={{ opacity: 0, scale: 0.35 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.45, delay: 0.65, ease: silkyEase }}
      />
      <motion.div
        style={{ y: panelY }}
        className="hero-orb hero-orb-right"
        initial={{ opacity: 0, scale: 0.35 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.55, delay: 0.75, ease: silkyEase }}
      />

      <div className="hero-shell">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.18, delayChildren: 0.35 } },
          }}
          className="hero-copy"
        >
          <motion.span
            className="hero-eyebrow"
            variants={{
              hidden: { opacity: 0, y: 42, filter: "blur(12px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: silkyEase } },
            }}
          >
            <Sparkles size={14} />
            Product Experience Portfolio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 120, scaleY: 0.68, filter: "blur(22px)", clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, y: 0, scaleY: 1, filter: "blur(0px)", clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 1.45, delay: 0.72, ease: silkyEase }}
          >
            {profile.headline}
          </motion.h1>
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 54, filter: "blur(14px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: silkyEase } },
            }}
          >
            {profile.intro}
          </motion.p>
          <motion.div
            className="hero-actions"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            {[
              { href: "#projects", className: "primary-button", label: "查看作品" },
              { href: `mailto:${profile.email}`, className: "secondary-button", label: "预约沟通" },
            ].map((action) => (
              <motion.a
                key={action.label}
                href={action.href}
                className={action.className}
                variants={{
                  hidden: { opacity: 0, y: 42, scaleX: 0.72, filter: "blur(12px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scaleX: 1,
                    filter: "blur(0px)",
                    transition: { duration: 0.9, ease: silkyEase },
                  },
                }}
              >
                {action.label}
                <ArrowRight size={16} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 150, scale: 0.88, filter: "blur(24px)", clipPath: "inset(22% 12% 100% 12% round 24px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)", clipPath: "inset(0% 0% 0% 0% round 18px)" }}
          transition={{ duration: 1.55, delay: 1.22, ease: silkyEase }}
          className="dashboard-stage"
        >
          <div className="dashboard-frame">
            <div className="dashboard-topbar">
              <div className="flex items-center gap-2">
                <span className="brand-dot">
                  <Layers3 size={14} />
                </span>
                <span>{profile.name}</span>
              </div>
              <div className="dashboard-search">Search portfolio</div>
              <span>Hi Designer</span>
            </div>

            <div className="dashboard-body">
              <div className="dashboard-main">
                <p className="dashboard-label">Project Flow</p>
                <h3>设计系统与体验重塑</h3>
                <div className="tab-row">
                  <span className="active">AI 平台</span>
                  <span>医疗影像</span>
                  <span>组件库</span>
                  <span>AIGC</span>
                </div>
                <div className="chart-card">
                  <div className="chart-head">
                    <span>Output Efficiency</span>
                    <span>+35%</span>
                  </div>
                  <div className="bar-chart" aria-hidden="true">
                    {[58, 42, 55, 49, 88, 61, 70].map((height, index) => (
                      <motion.span
                        key={index}
                        style={{ height: `${height}%` }}
                        className={index === 4 ? "active" : ""}
                        initial={{ scaleY: 0, opacity: 0 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        transition={{ duration: 0.9, delay: 1.65 + index * 0.07, ease: silkyEase }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="dashboard-side">
                <div className="metric-card featured">
                  <span>Unified Pages</span>
                  <strong>100+</strong>
                </div>
                <div className="metric-list">
                  {metrics.map((metric) => (
                    <div key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="brand-strip"
          initial={{ opacity: 0, y: 38, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 1.7, ease: silkyEase }}
        >
          <span>Trusted Experience</span>
          <b>百度智能云</b>
          <b>百度秒哒</b>
          <b>万东医疗</b>
          <b>燕山大学</b>
        </motion.div>
      </div>

      <a href={`mailto:${profile.email}`} className="floating-contact hidden lg:inline-flex">
        联系我
        <ArrowRight size={16} />
      </a>

      <div className="absolute bottom-8 left-6 z-20 flex gap-3 lg:hidden">
        <a className="contact-mini" href={`tel:${profile.phone}`} aria-label="拨打电话">
          <Phone size={17} />
        </a>
        <a className="contact-mini" href={`mailto:${profile.email}`} aria-label="发送邮件">
          <Mail size={17} />
        </a>
      </div>
    </section>
  );
}
