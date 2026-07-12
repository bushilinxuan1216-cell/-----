import {
  BarChart3,
  Component,
  DraftingCompass,
  Globe2,
  Layers3,
  Mail,
  PenTool,
  Phone,
  Sparkles,
  Workflow,
} from "lucide-react";

export const profile = {
  name: "卢潇浪",
  role: "UI/UX 设计师",
  headline: "以系统化视觉语言，重塑复杂产品的体验秩序。",
  intro:
    "聚焦 B 端 AI 平台、医疗影像系统与设计系统搭建，擅长从业务语境出发建立清晰的信息层级、组件资产与交互流程。",
  location: "长沙市 / 可远程协作",
  phone: "195-1779-4950",
  email: "747411274@qq.com",
  education: "燕山大学 · 产品设计 · 2022.08 - 2026.06",
  heroPoster: "/assets/hero-ux-studio.png",
  heroVideo: "",
  portrait: "/assets/hero-ux-studio.png",
  resumeFile: "C:/Users/luxiaolang/Desktop/简历.docx",
};

export const navItems = [
  { label: "经历", href: "#experience" },
  { label: "项目", href: "#projects" },
  { label: "优势", href: "#strengths" },
  { label: "联系", href: "#contact" },
];

export const metrics = [
  { value: "20+", label: "省国级竞赛奖项" },
  { value: "100+", label: "统一调性页面输出" },
  { value: "35%", label: "作图效率提升" },
  { value: "90%", label: "线上还原度" },
];

export const experiences = [
  {
    company: "百度 · 用户体验部",
    title: "UI 设计实习",
    time: "2025.11 - 2026.04",
    tags: ["AI 平台", "视觉焕新", "组件库"],
    points: [
      "参与百度智能云 AI 大模型开发平台系列产品百度千帆、百度秒哒等产品视觉设计。",
      "参与千帆视觉语言焕新，从 0-1 视觉重构斑澜千帆组件 6 个。",
      "独立负责日常需求，从需求评审、视觉输出到走查验收，推动 10 余次需求定义。",
      "通过 AIGC 文生图与图生图流程，产出 80+ 官网、平台、Agent 功能头像配图并切图交付。",
      "结合竞品分析与业务场景优化并绘制 30+ icon。",
    ],
  },
  {
    company: "美的 I 万东医疗 · 动态产品部",
    title: "UI 交互实习",
    time: "2025.07 - 2025.09",
    tags: ["医疗影像", "交互流程", "数据界面"],
    points: [
      "参与万东创世 6 医疗影像系统迭代设计，协同解决视觉动线混乱与信息层级模糊问题。",
      "协同主设计师优化医疗报告生成 2 个核心交互流程，效率提高 28%。",
      "负责 20+ 基础界面视觉，包括心脏双角度三维分析、灌注成像等数据图表与列表界面。",
      "围绕穿刺针导航、血管编辑等专业操作绘制 20+ 医学意向图标并交付开发。",
    ],
  },
];

export const projects = [
  {
    slug: "qianfan-visual-refresh",
    title: "百度千帆 · 产品视觉焕新融合升级",
    type: "视觉焕新 / 系统搭建",
    year: "2026",
    image: "/assets/hero-ux-studio.png",
    summary:
      "围绕 AI 大模型开发平台的页面框架、气泡样式与组件细节一致性问题，参与视觉语言重构与组件资产沉淀。",
    result: "沉淀斑澜组件 6 个，输出统一页面 100+，整体作图效率提高 35%。",
    details: [
      "整理扣子、百炼等直接竞品，总结页面视觉风格参考。",
      "归纳字节、腾讯等组件库能力，复用到刷新页面的模块搭建中。",
      "强化品牌统一性与协同效率，验收期线上还原度达 90%。",
    ],
    accent: "cyan",
  },
  {
    slug: "miaoda-experience-remodel",
    title: "百度秒哒 · 产品体验重塑",
    type: "体验重塑 / 个人中心",
    year: "2026",
    image: "/assets/hero-ux-studio.png",
    summary:
      "针对规范混乱、作图成本高、线上体验不一致与移动端难用等痛点，参与秒哒产品体验重塑。",
    result: "聚焦 1 套最终方案，降低副功能干扰，提高核心功能操作效率。",
    details: [
      "主要负责个人中心优化，通过布局调整建立更清晰的视觉动线。",
      "优化设置功能路径与作品卡片样式，新增查找能力提升体验。",
      "通过强化信息层级改善图稿与线上一致性。",
    ],
    accent: "amber",
  },
  {
    slug: "medical-imaging-system",
    title: "万东医疗 · 医疗影像系统迭代",
    type: "UI 交互 / 医疗数据界面",
    year: "2025",
    image: "/assets/hero-ux-studio.png",
    summary:
      "面向医疗影像复杂任务场景，优化报告生成核心流程、数据图表卡片与专业操作图标体系。",
    result: "核心流程效率提高 28%，完成 20+ 基础界面与 20+ 专业图标交付。",
    details: [
      "协同梳理医疗报告生成链路，减少关键操作阻力。",
      "为心脏双角度三维分析、灌注成像等界面建立更明确的数据层级。",
      "围绕临床专业语义绘制图标，兼顾可识别性与开发交付。",
    ],
    accent: "steel",
  },
];

export const strengths = [
  {
    icon: Component,
    title: "设计系统搭建",
    text: "能从 0-1 拆解组件结构、状态与复用规则，提升产品界面一致性与协作效率。",
  },
  {
    icon: Workflow,
    title: "复杂流程重构",
    text: "擅长梳理业务路径、角色目标与任务优先级，将复杂操作转化为清晰动线。",
  },
  {
    icon: Layers3,
    title: "信息层级组织",
    text: "通过版式、密度、对比与视觉节奏，改善 B 端和医疗场景中的阅读效率。",
  },
  {
    icon: PenTool,
    title: "高质量视觉输出",
    text: "稳定产出 UI 视觉稿、运营专题、功能头像、业务 icon 与切图交付物。",
  },
  {
    icon: DraftingCompass,
    title: "产研协同落地",
    text: "熟悉需求评审、视觉内审、开发对接与走查验收，重视线上还原。",
  },
  {
    icon: Sparkles,
    title: "AIGC 提效",
    text: "能用关键词文生图、风格拆解与图生图流程拓展视觉方案并提高出图效率。",
  },
];

export const contactLinks = [
  { icon: Phone, label: "电话", value: profile.phone, href: `tel:${profile.phone}` },
  { icon: Mail, label: "邮箱", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Globe2, label: "社交账号", value: "Behance / 即刻 / 小红书待补充", href: "#" },
  { icon: BarChart3, label: "作品集文件", value: "真实项目素材待替换", href: "#" },
];
