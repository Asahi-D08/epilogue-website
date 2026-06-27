import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import {
  BookOpen,
  BriefcaseBusiness,
  ChevronRight,
  Eye,
  Gamepad2,
  Image,
  MessageSquareText,
  Mic2,
  MonitorUp,
  Search,
  Sparkles
} from 'lucide-react'
import character from './assets/character.png'
import characterAlt from './assets/character-2.png'
import bookClosed from './assets/book-closed.png'

const CONSOLE_URL = '#signup'

const sceneIcons = [Gamepad2, BookOpen, BriefcaseBusiness, Eye]
const featureIcons = [MonitorUp, Search, MessageSquareText, Mic2, Image, Sparkles]

const copy = {
  en: {
    lang: 'en',
    nav: {
      aria: 'Main navigation',
      brandAria: 'epilogue home',
      concept: 'Concept',
      scenes: 'Scenes',
      features: 'Features',
      signup: 'Reserve'
    },
    languageToggle: {
      current: 'EN',
      ariaLabel: 'Switch language to Chinese'
    },
    hero: {
      eyebrow: ['FINAL QUEST CLEARED', 'AFTER STORY ONLINE'],
      lede: 'After the game ends, she stays on your desktop for the next chapter.',
      subcopy:
        'epiloguebot is an AI companion grown from a desktop-pet demo: it chats, reads your screen, listens to you, and keeps the same companion identity across games, reading, and work.',
      primaryCta: 'Reserve access',
      secondaryCta: 'Explore the concept',
      characterAria: 'epiloguebot desktop companion character',
      characterAlt: 'epiloguebot anime desktop companion',
      terminalTitle: 'SCREEN_CONTEXT.LOG',
      terminalStrong: 'Detected: Boss phase two / low potions / teammate down',
      terminalText: 'Suggestion: create distance first, then punish after the recovery window.',
      dialogueSpeaker: 'epiloguebot',
      dialogueText:
        'After the results screen closes, I am still here. The next match, next page, or next email can all start with me.'
    },
    beatsAria: 'Product rhythm',
    beats: ['Battle cleared', 'Back to desktop', 'Character remains', 'Next chapter starts'],
    concept: {
      kicker: 'PRODUCT THESIS',
      title: 'Not an NPC inside the game, but a companion after it ends.',
      body:
        'epilogue starts from the idea of the story after the ending. Most AI tools ask you to switch windows, rebuild context, and explain what you are doing again. epiloguebot moves closer to the desktop instead, observes the current scene as a character, and answers only when it can be short, precise, and emotionally present.',
      artAria: 'Closed book representing the waiting companion',
      bookAlt: 'epiloguebot standby book form',
      standby: 'standby mode'
    },
    scenesHeading: {
      kicker: 'COMPANION MODES',
      title: 'Four daily modes, one desktop character.'
    },
    scenes: [
      {
        title: 'Play games with you',
        kicker: 'Guides / review / teammate morale',
        copy:
          'Reads objectives, boss mechanics, and inventory states, then gives suggestions without breaking your play rhythm.'
      },
      {
        title: 'Read with you',
        kicker: 'Excerpts / explanations / chapter pacing',
        copy:
          'Turns dense material into clear notes, catches questions when you pause, and remembers where you left off.'
      },
      {
        title: 'Work with you',
        kicker: 'Meetings / drafts / task cleanup',
        copy:
          'Stays at the edge of the desktop and turns what is on screen into next actions, without becoming another heavy tool.'
      },
      {
        title: 'Read your screen',
        kicker: 'Context / multimodal / low interruption',
        copy:
          'Understands screenshots, windows, and image inputs, then decides whether speaking up is actually useful.'
      }
    ],
    featuresHeading: {
      kicker: 'WHAT IT CAN DO',
      title: 'Put chat intelligence inside a companion character.'
    },
    features: [
      { label: 'Transparent always-on-top pet', text: 'Lives like a game HUD without covering your main window.' },
      { label: 'Guide search', text: 'Turns levels, errors, and jargon into short executable advice.' },
      { label: 'Streaming chat', text: 'Replies arrive character by character, preserving presence and rhythm.' },
      { label: 'Voice dialogue', text: 'Speech input and spoken output make the character feel nearby.' },
      { label: 'Image understanding', text: 'Screenshots, questions, and interfaces can all become context.' },
      { label: 'Skin system', text: 'Character appearance is separate from capability, ready for more companion forms.' }
    ],
    demo: {
      kicker: 'LIVE DESKTOP FEELING',
      title: 'This website sells the feeling of the product before it sells the admin system.',
      body:
        'The character floats lightly in the corner. Guide tips appear like in-game comms. During reading, she becomes a note partner; during work, she quiets down and leaves only the next action.',
      boardAria: 'Product usage preview',
      gameLabel: 'QUEST CLEAR',
      gameTitle: 'Abyss Corridor B3',
      gameText: 'There is still a hidden chest. Do not quit yet.',
      readLabel: 'READING NOTE',
      readTitle: 'This passage means: character memory starts crossing into reality.',
      readText: 'I can turn it into three notes.',
      characterAlt: 'epiloguebot work mode character preview'
    },
    signup: {
      kicker: 'NEXT BUILD',
      title: 'Before the admin system connects, establish the product feeling first.',
      body:
        'The registration button will later connect to your backend management system. For now, the site carries the brand, design thesis, and core capability story.',
      aria: 'Reserve access to epilogue',
      cta: 'Reserve access'
    }
  },
  zh: {
    lang: 'zh-CN',
    nav: {
      aria: '主导航',
      brandAria: 'epilogue 首页',
      concept: '理念',
      scenes: '场景',
      features: '能力',
      signup: '预约'
    },
    languageToggle: {
      current: '中文',
      ariaLabel: 'Switch language to English'
    },
    hero: {
      eyebrow: ['FINAL QUEST CLEARED', 'AFTER STORY ONLINE'],
      lede: '游戏结束后，她仍在桌面陪你继续下一章。',
      subcopy:
        'epiloguebot 是一个从 Demo 桌宠长出来的 AI 角色：会聊天、能看屏幕、能听你说话，在游戏、阅读和工作之间保持同一个陪伴身份。',
      primaryCta: '预约注册',
      secondaryCta: '了解产品理念',
      characterAria: 'epiloguebot 桌面角色形象',
      characterAlt: 'epiloguebot 动漫桌面角色',
      terminalTitle: 'SCREEN_CONTEXT.LOG',
      terminalStrong: '识别到：Boss 二阶段 / 血瓶不足 / 队友倒地',
      terminalText: '建议：先拉开距离，等硬直后补一次控制。',
      dialogueSpeaker: 'epiloguebot',
      dialogueText: '结算画面关掉以后，我还在。下一局、下一页、下一封邮件，都可以叫我。'
    },
    beatsAria: '产品节奏',
    beats: ['战斗结束', '回到桌面', '角色仍在', '下一章开始'],
    concept: {
      kicker: 'PRODUCT THESIS',
      title: '不是游戏里的 NPC，而是结束后的同伴。',
      body:
        'epilogue 的设计理念来自“结尾之后的故事”。很多 AI 工具要求你切换窗口、整理上下文、重新解释自己在做什么；epiloguebot 反过来贴近桌面，以角色的方式观察当前场景，在你需要时给出短、准、带情绪温度的回应。',
      artAria: '合上的书本代表等待中的角色',
      bookAlt: 'epiloguebot 待机书本形态',
      standby: 'standby mode'
    },
    scenesHeading: {
      kicker: 'COMPANION MODES',
      title: '四种日常场景，同一个桌面角色。'
    },
    scenes: [
      {
        title: '陪你打游戏',
        kicker: '攻略 / 复盘 / 队友情绪安抚',
        copy: '读屏识别任务目标、Boss 机制和背包状态，边玩边给出不打断节奏的建议。'
      },
      {
        title: '陪你读书',
        kicker: '摘录 / 解释 / 章节陪跑',
        copy: '把长段材料拆成可理解的笔记，在你停顿时接住问题，也记得你刚刚读到哪里。'
      },
      {
        title: '陪你工作',
        kicker: '会议 / 草稿 / 任务整理',
        copy: '停在桌面边缘，帮你把屏幕上的信息整理成下一步行动，而不是再开一个复杂工具。'
      },
      {
        title: '读取你的屏幕',
        kicker: '上下文 / 多模态 / 低侵入',
        copy: '理解截图、窗口和图片输入，知道你正在面对什么，再决定要不要开口。'
      }
    ],
    featuresHeading: {
      kicker: 'WHAT IT CAN DO',
      title: '把聊天能力放进一个会陪伴的角色外壳。'
    },
    features: [
      { label: '透明置顶桌宠', text: '像游戏 HUD 一样常驻，不挡住主要窗口。' },
      { label: '攻略查找', text: '把关卡、报错、术语变成可执行的短建议。' },
      { label: '流式聊天', text: '回复逐字出现，保留角色感和陪伴节奏。' },
      { label: '语音对话', text: '语音输入和朗读输出，让角色像在旁边说话。' },
      { label: '图片理解', text: '截图、题目、界面都可以成为对话上下文。' },
      { label: '皮肤系统', text: '角色外观独立于能力，可持续扩展不同陪伴形象。' }
    ],
    demo: {
      kicker: 'LIVE DESKTOP FEELING',
      title: '官网展示的不是后台系统，而是产品应该给人的第一感觉。',
      body: '角色在右下角轻轻漂浮，攻略建议像游戏内通讯一样弹出；读书时变成批注伙伴，工作时则收起情绪，只留下下一步行动。',
      boardAria: '产品使用场景预览',
      gameLabel: 'QUEST CLEAR',
      gameTitle: '深渊回廊 B3',
      gameText: '还有隐藏宝箱，别急着退出。',
      readLabel: 'READING NOTE',
      readTitle: '这段可以理解成：角色记忆开始覆盖现实。',
      readText: '我帮你整理成三条笔记。',
      characterAlt: 'epiloguebot 工作模式角色展示'
    },
    signup: {
      kicker: 'NEXT BUILD',
      title: '后台管理页接入前，先把产品气质立住。',
      body: '注册按钮后续会连接你的后台管理系统。当前官网先承载品牌、设计理念和核心能力表达。',
      aria: '预约注册 epilogue',
      cta: '预约注册'
    }
  }
}

const createIconItems = (items, icons) => items.map((item, index) => ({
  ...item,
  icon: icons[index]
}))

function App() {
  const [language, setLanguage] = useState('en')
  const rootRef = useRef(null)
  const heroRef = useRef(null)
  const cursorRef = useRef(null)
  const characterRef = useRef(null)
  const t = copy[language]
  const scenes = createIconItems(t.scenes, sceneIcons)
  const features = createIconItems(t.features, featureIcons)

  useEffect(() => {
    document.documentElement.lang = t.lang
  }, [t.lang])

  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const root = rootRef.current
    const hero = heroRef.current
    const cursor = cursorRef.current
    const characterNode = characterRef.current

    if (!root || reduceMotion) return undefined

    const context = gsap.context(() => {
      gsap.from('[data-rise]', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.09
      })

      gsap.from('[data-panel]', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        delay: 0.35,
        ease: 'power2.out',
        stagger: 0.08
      })

      gsap.to(characterNode, {
        y: -16,
        duration: 3.2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      })

      gsap.to('.star-bit', {
        y: -14,
        opacity: 0.28,
        duration: 2.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.28
      })
    }, root)

    const moveX = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' })
    const moveY = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' })
    const heroTiltX = gsap.quickTo(hero, '--tilt-x', { duration: 0.45, ease: 'power3.out' })
    const heroTiltY = gsap.quickTo(hero, '--tilt-y', { duration: 0.45, ease: 'power3.out' })

    function handlePointerMove(event) {
      const bounds = hero.getBoundingClientRect()
      const relX = event.clientX - bounds.left
      const relY = event.clientY - bounds.top
      moveX(relX)
      moveY(relY)
      heroTiltX((relX / bounds.width - 0.5) * 18)
      heroTiltY((relY / bounds.height - 0.5) * -12)
    }

    hero.addEventListener('pointermove', handlePointerMove)

    return () => {
      hero.removeEventListener('pointermove', handlePointerMove)
      context.revert()
    }
  }, [])

  return (
    <main ref={rootRef} className="site-shell">
      <section ref={heroRef} className="hero-scene" aria-labelledby="hero-title">
        <div ref={cursorRef} className="cursor-flare" aria-hidden="true" />
        <div className="scanline" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <nav className="topbar" aria-label={t.nav.aria} data-rise>
          <a className="brand-mark" href="#top" aria-label={t.nav.brandAria}>
            <span className="brand-sigil">E</span>
            <span>epilogue</span>
          </a>
          <div className="topbar-actions">
            <div className="nav-links">
              <a href="#concept">{t.nav.concept}</a>
              <a href="#scenes">{t.nav.scenes}</a>
              <a href="#features">{t.nav.features}</a>
              <a href={CONSOLE_URL}>{t.nav.signup}</a>
            </div>
            <button
              className="language-toggle"
              type="button"
              aria-label={t.languageToggle.ariaLabel}
              onClick={() => setLanguage(current => (current === 'en' ? 'zh' : 'en'))}
            >
              {t.languageToggle.current}
            </button>
          </div>
        </nav>

        <div id="top" className="hero-content">
          <div className="hero-copy">
            <div className="episode-label" data-rise>
              {t.hero.eyebrow.map(label => (
                <span key={label}>{label}</span>
              ))}
            </div>
            <h1 id="hero-title" data-rise>epilogue</h1>
            <p className="hero-lede" data-rise>
              {t.hero.lede}
            </p>
            <p className="hero-subcopy" data-rise>
              {t.hero.subcopy}
            </p>
            <div className="hero-actions" data-rise>
              <a className="primary-cta" href={CONSOLE_URL}>
                <span>{t.hero.primaryCta}</span>
                <ChevronRight aria-hidden="true" size={19} />
              </a>
              <a className="ghost-cta" href="#concept">
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="hero-character" aria-label={t.hero.characterAria}>
            <div className="hud-window terminal-window" data-panel>
              <span className="window-title">{t.hero.terminalTitle}</span>
              <strong>{t.hero.terminalStrong}</strong>
              <p>{t.hero.terminalText}</p>
            </div>
            <div className="character-stage" data-panel>
              <div className="star-bit bit-a" aria-hidden="true" />
              <div className="star-bit bit-b" aria-hidden="true" />
              <div className="star-bit bit-c" aria-hidden="true" />
              <img ref={characterRef} src={character} alt={t.hero.characterAlt} />
            </div>
            <div className="hud-window dialogue-window" data-panel>
              <span className="speaker">{t.hero.dialogueSpeaker}</span>
              <p>{t.hero.dialogueText}</p>
            </div>
          </div>
        </div>

        <div className="beat-strip" aria-label={t.beatsAria}>
          {t.beats.map((beat, index) => (
            <span key={beat} data-rise>
              <b>{String(index + 1).padStart(2, '0')}</b>
              {beat}
            </span>
          ))}
        </div>
      </section>

      <section id="concept" className="concept-section">
        <div className="section-kicker">{t.concept.kicker}</div>
        <div className="concept-layout">
          <div>
            <h2>{t.concept.title}</h2>
            <p>
              {t.concept.body}
            </p>
          </div>
          <div className="concept-art" aria-label={t.concept.artAria}>
            <img src={bookClosed} alt={t.concept.bookAlt} />
            <span>{t.concept.standby}</span>
          </div>
        </div>
      </section>

      <section id="scenes" className="scenes-section">
        <div className="section-heading">
          <span className="section-kicker">{t.scenesHeading.kicker}</span>
          <h2>{t.scenesHeading.title}</h2>
        </div>
        <div className="scene-grid">
          {scenes.map(({ icon: Icon, title, kicker, copy }) => (
            <article className="scene-card" key={title}>
              <Icon aria-hidden="true" size={28} />
              <span>{kicker}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="features" className="features-section">
        <div className="section-heading">
          <span className="section-kicker">{t.featuresHeading.kicker}</span>
          <h2>{t.featuresHeading.title}</h2>
        </div>
        <div className="feature-marquee">
          {features.map(({ icon: Icon, label, text }) => (
            <article className="feature-chip" key={label}>
              <Icon aria-hidden="true" size={23} />
              <div>
                <h3>{label}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="demo-section" aria-labelledby="demo-title">
        <div className="demo-copy">
          <span className="section-kicker">{t.demo.kicker}</span>
          <h2 id="demo-title">{t.demo.title}</h2>
          <p>
            {t.demo.body}
          </p>
        </div>
        <div className="demo-board" aria-label={t.demo.boardAria}>
          <div className="mock-screen game-screen">
            <span>{t.demo.gameLabel}</span>
            <strong>{t.demo.gameTitle}</strong>
            <p>{t.demo.gameText}</p>
          </div>
          <div className="mock-screen read-screen">
            <span>{t.demo.readLabel}</span>
            <strong>{t.demo.readTitle}</strong>
            <p>{t.demo.readText}</p>
          </div>
          <img src={characterAlt} alt={t.demo.characterAlt} />
        </div>
      </section>

      <section id="signup" className="signup-section">
        <div>
          <span className="section-kicker">{t.signup.kicker}</span>
          <h2>{t.signup.title}</h2>
          <p>
            {t.signup.body}
          </p>
        </div>
        <a className="primary-cta" href={CONSOLE_URL} aria-label={t.signup.aria}>
          <span>{t.signup.cta}</span>
          <ChevronRight aria-hidden="true" size={19} />
        </a>
      </section>
    </main>
  )
}

export default App
