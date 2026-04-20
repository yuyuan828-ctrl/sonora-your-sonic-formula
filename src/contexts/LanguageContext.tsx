import React, { createContext, useContext, useState, useCallback } from "react";

export type Language = "en" | "zh";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav
    "nav.home": "Home",
    "nav.explore": "Explore Inspiration",
    "nav.blend": "Blend Formula",
    "nav.works": "My Works",
    "nav.refill": "Refill Materials",
    "nav.login": "Log In",
    "nav.signup": "Sign Up",

    // Hero
    "hero.tag": "Premium AI Music Creation",
    "hero.title.1": "Find the Sound ",
    "hero.title.2": "That Feels Like You",
    "hero.desc": "Explore inspiration, build your formula, and begin shaping a music piece defined by mood, memory, and direction.",
    "hero.cta.explore": "Explore Inspiration",
    "hero.cta.formula": "Build Your Formula",

    // Main Notes Section
    "mainNote.tag": "Musical Direction",
    "mainNote.title.1": "Every Formula Starts with a ",
    "mainNote.title.2": "Main Note",
    "mainNote.desc": "Choose a direction that resonates with you. Each one sets the foundation for your unique formula.",
    "mainNote.ambient": "Ambient",
    "mainNote.ambient.desc": "Atmospheric layers and textures",
    "mainNote.electronic": "Electronic",
    "mainNote.electronic.desc": "Synthetic tones and rhythms",
    "mainNote.cinematic": "Cinematic",
    "mainNote.cinematic.desc": "Orchestral depth and drama",
    "mainNote.acoustic": "Acoustic",
    "mainNote.acoustic.desc": "Organic warmth and resonance",
    "mainNote.lofi": "Lo-Fi",
    "mainNote.lofi.desc": "Textured imperfection and calm",
    "mainNote.neoclassical": "Neo-Classical",
    "mainNote.neoclassical.desc": "Modern classical elegance",

    // How It Works
    "how.tag": "The Process",
    "how.title.1": "How ",
    "how.title.2": "Sonora",
    "how.title.3": " Works",
    "how.step1.title": "Explore Inspiration",
    "how.step1.desc": "Browse moods, textures, and sonic palettes that resonate with your vision.",
    "how.step2.title": "Build Your Formula",
    "how.step2.desc": "Combine elements into a unique musical formula that defines your sound.",
    "how.step3.title": "Begin the Blend",
    "how.step3.desc": "Let our AI weave your formula into a cohesive, original composition.",
    "how.step4.title": "Receive Your Work",
    "how.step4.desc": "Your custom music piece, shaped by mood, memory, and artistic direction.",

    // Bottom CTA
    "cta.tag": "Your Journey",
    "cta.title.1": "Begin with Inspiration. ",
    "cta.title.2": "Shape Something Personal.",
    "cta.desc": "Explore musical direction, gather what moves you, and let your formula begin to take form.",
    "cta.button": "Explore Inspiration",

    // Footer
    "footer.brand": "Sonora",
    "footer.copy": "© 2026 Sonora. Premium AI Music Creation.",

    // Explore
    "explore.tag": "Discovery",
    "explore.title.1": "Explore ",
    "explore.title.2": "Inspiration",
    "explore.desc": "Listen freely, discover directions, and collect the sounds that speak to you.",
    "explore.moods": "Mood Fragments",
    "explore.mainNotes": "Main Notes",
    "explore.samples": "Inspiration Samples",
    "explore.samples.count": "samples",
    "explore.added": "Added",
    "explore.collect": "Collect",
    "explore.formula.title": "Your Formula",
    "explore.formula.shaping": "Taking shape…",
    "explore.formula.empty": "Begin exploring to shape your formula",
    "explore.formula.emotionalMode": "Emotional Mode",
    "explore.formula.mainNote": "Main Note",
    "explore.formula.moodFragments": "Mood Fragments",
    "explore.formula.samples": "Samples",
    "explore.formula.continue": "Continue to Formula",
    "explore.formula.emptyDesc": "Select moods, notes, and samples to shape your formula",
    "explore.bar.sample": "sample",
    "explore.bar.samples": "samples",
    "explore.bar.collected": "collected",
    "explore.bar.more": "more",

    // Explore modes
    "mode.mistGlow": "Mist Glow",
    "mode.mistGlow.desc": "Gentle, healing, dreamy",
    "mode.sparkPulse": "Spark Pulse",
    "mode.sparkPulse.desc": "Energetic, intense, rhythmic",
    "mode.nightTide": "Night Tide",
    "mode.nightTide.desc": "Deep, reflective, cinematic",

    // Mood names
    "mood.Dreamy": "Dreamy",
    "mood.Healing": "Healing",
    "mood.Romantic": "Romantic",
    "mood.Gentle": "Gentle",
    "mood.Ethereal": "Ethereal",
    "mood.Intense": "Intense",
    "mood.Reflective": "Reflective",
    "mood.Powerful": "Powerful",

    // Blend
    "blend.tag": "Blend Formula",
    "blend.title": "Shape Your Musical Essence",
    "blend.desc": "Your collected inspiration converges here. Adjust, blend, and refine until it feels like yours.",
    "blend.ingredients": "Ingredients",
    "blend.ingredients.desc": "Select and refine your elements",
    "blend.mainNote": "Main Note",
    "blend.moodFragments": "Mood Fragments",
    "blend.scene": "Inspiration Scene",
    "blend.blendDepth": "Blend Depth",
    "blend.formula": "Your Formula",
    "blend.elements": "elements",
    "blend.depth": "depth",
    "blend.moods": "Moods",
    "blend.samples": "Samples",
    "blend.finalize": "Finalize Formula",
    "blend.vessel": "Blending Vessel",
    "blend.vessel.desc": "Custom component placeholder",

    // My Works
    "works.tag": "Collection",
    "works.title": "My Works",
    "works.desc": "A collection of the pieces you've started, shaped, and brought into form.",
    "works.materials": "Materials",
    "works.refill": "Refill Materials",
    "works.all": "All",
    "works.inProgress": "In Progress",
    "works.completed": "Completed",
    "works.browseByNote": "Browse by Main Note",
    "works.note": "Note",
    "works.layer": "Layer",
    "works.viewDetails": "View Details",
    "works.bottomCta": "Every piece begins with a spark of inspiration.",
    "works.exploreNew": "Explore New Inspiration",

    // Work Detail
    "detail.tag": "Work",
    "detail.back": "Back to My Works",
    "detail.preview": "Preview",
    "detail.formula": "Formula",
    "detail.scene": "Scene",
    "detail.mainNote": "Main Note",
    "detail.blendDepth": "Blend Depth",
    "detail.inspirationSamples": "Inspiration Samples",
    "detail.moodFragments": "Mood Fragments",
    "detail.notes": "Notes",
    "detail.returnToWorks": "Return to My Works",
    "detail.exploreNew": "Explore New Inspiration",
    "detail.notFound": "Work not found",

    // Refill
    "refill.tag": "Resources",
    "refill.title": "Refill Materials",
    "refill.desc": "Prepare the materials you need for your next piece to take shape.",
    "refill.balance": "Current Balance",
    "refill.balanceDesc": "Your current balance is ready for upcoming creation.",
    "refill.howTitle": "How Materials Work",
    "refill.howDesc": "Materials are used when shaping and refining a music piece. Different levels of creation depth or complexity may draw on different amounts — allowing you to invest more deeply into the pieces that matter most.",
    "refill.options": "Refill Options",
    "refill.popular": "Popular",
    "refill.materials": "materials",
    "refill.refillPack": "Refill This Pack",
    "refill.bottom": "Refill only as you need — your materials stay with you until they're shaped into something new.",
    "refill.continue": "Continue Creating",
    "refill.basic": "Basic Materials Pack",
    "refill.basic.desc": "A light refill for quick creative sessions.",
    "refill.advanced": "Advanced Materials Pack",
    "refill.advanced.desc": "Enough depth for several rich compositions.",
    "refill.full": "Full Materials Pack",
    "refill.full.desc": "Ample resources for extended creative journeys.",

    // Auth
    "login.title": "Welcome Back",
    "login.desc": "Enter your creative space",
    "login.email": "Email",
    "login.password": "Password",
    "login.button": "Log In",
    "login.signup": "Create an account",
    "login.forgot": "Forgot password?",
    "signup.title": "Create Your Account",
    "signup.desc": "Join a world of personalized music creation",
    "signup.name": "Name",
    "signup.email": "Email",
    "signup.password": "Password",
    "signup.confirm": "Confirm Password",
    "signup.button": "Sign Up",
    "signup.login": "Already have an account? Log In",

    // 404
    "notFound.title": "404",
    "notFound.desc": "Oops! Page not found",
    "notFound.link": "Return to Home",
  },
  zh: {
    // Nav
    "nav.home": "首页",
    "nav.explore": "探索灵感",
    "nav.blend": "调配公式",
    "nav.works": "我的作品",
    "nav.refill": "补充素材",
    "nav.login": "登录",
    "nav.signup": "注册",

    // Hero
    "hero.tag": "高端 AI 音乐创作",
    "hero.title.1": "找到属于你的 ",
    "hero.title.2": "声音",
    "hero.desc": "探索灵感、构建配方，开始塑造一段由情绪、记忆和方向定义的音乐作品。",
    "hero.cta.explore": "探索灵感",
    "hero.cta.formula": "构建配方",

    // Main Notes Section
    "mainNote.tag": "音乐方向",
    "mainNote.title.1": "每个配方都始于一个 ",
    "mainNote.title.2": "主音",
    "mainNote.desc": "选择一个与你产生共鸣的方向。每一个都为你的独特配方奠定基础。",
    "mainNote.ambient": "氛围",
    "mainNote.ambient.desc": "大气层次与纹理",
    "mainNote.electronic": "电子",
    "mainNote.electronic.desc": "合成音色与节奏",
    "mainNote.cinematic": "电影",
    "mainNote.cinematic.desc": "管弦乐深度与戏剧性",
    "mainNote.acoustic": "原声",
    "mainNote.acoustic.desc": "有机的温暖与共鸣",
    "mainNote.lofi": "Lo-Fi",
    "mainNote.lofi.desc": "质感的不完美与宁静",
    "mainNote.neoclassical": "新古典",
    "mainNote.neoclassical.desc": "现代古典优雅",

    // How It Works
    "how.tag": "创作流程",
    "how.title.1": "",
    "how.title.2": "Sonora",
    "how.title.3": " 如何运作",
    "how.step1.title": "探索灵感",
    "how.step1.desc": "浏览与你愿景产生共鸣的情绪、纹理和音色调色板。",
    "how.step2.title": "构建配方",
    "how.step2.desc": "将元素组合成定义你声音的独特音乐配方。",
    "how.step3.title": "开始调配",
    "how.step3.desc": "让我们的 AI 将你的配方编织成一首连贯的原创作品。",
    "how.step4.title": "收获作品",
    "how.step4.desc": "你的定制音乐作品，由情绪、记忆和艺术方向塑造。",

    // Bottom CTA
    "cta.tag": "你的旅程",
    "cta.title.1": "从灵感开始，",
    "cta.title.2": "塑造属于你的作品。",
    "cta.desc": "探索音乐方向，收集打动你的元素，让你的配方开始成形。",
    "cta.button": "探索灵感",

    // Footer
    "footer.brand": "Sonora",
    "footer.copy": "© 2026 Sonora。高端 AI 音乐创作。",

    // Explore
    "explore.tag": "发现",
    "explore.title.1": "探索",
    "explore.title.2": "灵感",
    "explore.desc": "自由聆听，发现方向，收集触动你的声音。",
    "explore.moods": "情绪碎片",
    "explore.mainNotes": "主音",
    "explore.samples": "灵感采样",
    "explore.samples.count": "个采样",
    "explore.added": "已添加",
    "explore.collect": "收集",
    "explore.formula.title": "你的配方",
    "explore.formula.shaping": "正在成形…",
    "explore.formula.empty": "开始探索以塑造你的配方",
    "explore.formula.emotionalMode": "情感模式",
    "explore.formula.mainNote": "主音",
    "explore.formula.moodFragments": "情绪碎片",
    "explore.formula.samples": "采样",
    "explore.formula.continue": "继续配方",
    "explore.formula.emptyDesc": "选择情绪、音符和采样来塑造你的配方",
    "explore.bar.sample": "个采样",
    "explore.bar.samples": "个采样",
    "explore.bar.collected": "已收集",
    "explore.bar.more": "更多",

    // Explore modes
    "mode.mistGlow": "雾光",
    "mode.mistGlow.desc": "温柔、治愈、梦幻",
    "mode.sparkPulse": "火花脉冲",
    "mode.sparkPulse.desc": "充满活力、强烈、有节奏",
    "mode.nightTide": "夜潮",
    "mode.nightTide.desc": "深沉、反思、电影般的",

    // Mood names
    "mood.Dreamy": "梦幻",
    "mood.Healing": "治愈",
    "mood.Romantic": "浪漫",
    "mood.Gentle": "温柔",
    "mood.Ethereal": "空灵",
    "mood.Intense": "强烈",
    "mood.Reflective": "沉思",
    "mood.Powerful": "力量",

    // Blend
    "blend.tag": "调配公式",
    "blend.title": "塑造你的音乐本质",
    "blend.desc": "你收集的灵感在这里汇聚。调整、混合和精炼，直到它属于你。",
    "blend.ingredients": "配料",
    "blend.ingredients.desc": "选择并精炼你的元素",
    "blend.mainNote": "主音",
    "blend.moodFragments": "情绪碎片",
    "blend.scene": "灵感场景",
    "blend.blendDepth": "调配深度",
    "blend.formula": "你的配方",
    "blend.elements": "个元素",
    "blend.depth": "深度",
    "blend.moods": "情绪",
    "blend.samples": "采样",
    "blend.finalize": "完成配方",
    "blend.vessel": "调配容器",
    "blend.vessel.desc": "自定义组件占位符",

    // My Works
    "works.tag": "作品集",
    "works.title": "我的作品",
    "works.desc": "你已开始、塑造并赋予形态的作品合集。",
    "works.materials": "素材",
    "works.refill": "补充素材",
    "works.all": "全部",
    "works.inProgress": "进行中",
    "works.completed": "已完成",
    "works.browseByNote": "按主音浏览",
    "works.note": "音符",
    "works.layer": "层次",
    "works.viewDetails": "查看详情",
    "works.bottomCta": "每一件作品都始于一个灵感的火花。",
    "works.exploreNew": "探索新灵感",

    // Work Detail
    "detail.tag": "作品",
    "detail.back": "返回我的作品",
    "detail.preview": "预览",
    "detail.formula": "配方",
    "detail.scene": "场景",
    "detail.mainNote": "主音",
    "detail.blendDepth": "调配深度",
    "detail.inspirationSamples": "灵感采样",
    "detail.moodFragments": "情绪碎片",
    "detail.notes": "笔记",
    "detail.returnToWorks": "返回我的作品",
    "detail.exploreNew": "探索新灵感",
    "detail.notFound": "未找到作品",

    // Refill
    "refill.tag": "资源",
    "refill.title": "补充素材",
    "refill.desc": "准备你下一件作品成形所需的素材。",
    "refill.balance": "当前余额",
    "refill.balanceDesc": "你的当前余额已准备好用于即将到来的创作。",
    "refill.howTitle": "素材如何运作",
    "refill.howDesc": "素材在塑造和精炼音乐作品时使用。不同级别的创作深度或复杂度可能需要不同数量的素材——让你能更深入地投入到最重要的作品中。",
    "refill.options": "补充选项",
    "refill.popular": "热门",
    "refill.materials": "素材",
    "refill.refillPack": "补充此套餐",
    "refill.bottom": "按需补充——你的素材会一直保留，直到它们被塑造成新的作品。",
    "refill.continue": "继续创作",
    "refill.basic": "基础素材包",
    "refill.basic.desc": "适合快速创作会话的轻量补充。",
    "refill.advanced": "高级素材包",
    "refill.advanced.desc": "足够深度，适合多首丰富的作品。",
    "refill.full": "完整素材包",
    "refill.full.desc": "充足的资源，适合长期创作之旅。",

    // Auth
    "login.title": "欢迎回来",
    "login.desc": "进入你的创意空间",
    "login.email": "邮箱",
    "login.password": "密码",
    "login.button": "登录",
    "login.signup": "创建账户",
    "login.forgot": "忘记密码？",
    "signup.title": "创建你的账户",
    "signup.desc": "加入个性化音乐创作的世界",
    "signup.name": "姓名",
    "signup.email": "邮箱",
    "signup.password": "密码",
    "signup.confirm": "确认密码",
    "signup.button": "注册",
    "signup.login": "已有账户？登录",

    // 404
    "notFound.title": "404",
    "notFound.desc": "抱歉！页面未找到",
    "notFound.link": "返回首页",
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("sonora-lang");
    return (saved === "zh" ? "zh" : "en") as Language;
  });

  const handleSetLanguage = useCallback((lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("sonora-lang", lang);
  }, []);

  const t = useCallback(
    (key: string) => translations[language][key] || key,
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
