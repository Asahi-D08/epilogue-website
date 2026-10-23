import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import {
  ChevronRight,
  Eye,
  MessageSquareText,
  Mic2,
  MonitorUp,
  Package,
  Sparkles
} from 'lucide-react'
import character from './assets/character.png'
import characterAlt from './assets/character-2.png'
import conceptPortrait from './assets/character-3.png'
import featherOne from './assets/feathers/feather-1.png'
import featherTwo from './assets/feathers/feather-2.png'
import featherThree from './assets/feathers/feather-3.png'
import featherFour from './assets/feathers/feather-4.png'

const BAIDU_URL = 'https://pan.baidu.com/s/1wjxTfZ981szhskGTXoOgNA?pwd=0721'
const GITHUB_URL = 'https://github.com/Asahi-D08/desktop-pet-Epilogue'

const featherImages = [featherOne, featherTwo, featherThree, featherFour]

const featherDrops = [
  { image: 0, left: 6, size: 92, fall: 24, delay: 3, sway: 46, swayTime: 4.6, tilt: -18, spin: 40, drift: 60, peak: 0.95 },
  { image: 3, left: 15, size: 34, fall: 19, delay: 11, sway: 28, swayTime: 3.4, tilt: 24, spin: -60, drift: 30, peak: 0.88, far: true },
  { image: 1, left: 24, size: 70, fall: 27, delay: 17, sway: 52, swayTime: 5.2, tilt: 8, spin: 30, drift: -40, peak: 0.92 },
  { image: 2, left: 33, size: 42, fall: 21, delay: 6, sway: 34, swayTime: 3.9, tilt: -30, spin: 70, drift: 50, peak: 0.82, far: true },
  { image: 0, left: 44, size: 58, fall: 26, delay: 21, sway: 40, swayTime: 4.8, tilt: 32, spin: -36, drift: -30, peak: 0.9 },
  { image: 3, left: 52, size: 40, fall: 18, delay: 9, sway: 30, swayTime: 3.6, tilt: -12, spin: 80, drift: 40, peak: 0.94 },
  { image: 1, left: 61, size: 48, fall: 23, delay: 2, sway: 44, swayTime: 4.3, tilt: 20, spin: -50, drift: -60, peak: 0.8, far: true },
  { image: 2, left: 69, size: 54, fall: 25, delay: 14, sway: 38, swayTime: 5, tilt: -24, spin: 44, drift: 30, peak: 0.93 },
  { image: 0, left: 77, size: 78, fall: 29, delay: 8, sway: 54, swayTime: 5.6, tilt: 10, spin: -30, drift: -50, peak: 0.88 },
  { image: 3, left: 85, size: 30, fall: 17, delay: 19, sway: 26, swayTime: 3.2, tilt: 36, spin: 90, drift: 20, peak: 0.8, far: true },
  { image: 1, left: 91, size: 62, fall: 22, delay: 12, sway: 42, swayTime: 4.4, tilt: -8, spin: 40, drift: -70, peak: 0.91 },
  { image: 2, left: 97, size: 36, fall: 20, delay: 4, sway: 30, swayTime: 3.8, tilt: 18, spin: -70, drift: -40, peak: 0.8, far: true }
]

function FeatherFall() {
  return (
    <div className="feather-fall" aria-hidden="true">
      {featherDrops.map((drop, index) => (
        <span
          key={index}
          className={drop.far ? 'feather-drop is-far' : 'feather-drop'}
          style={{
            '--left': `${drop.left}%`,
            '--size': `${drop.size}px`,
            '--fall': `${drop.fall}s`,
            '--delay': `-${drop.delay}s`,
            '--sway': `${drop.sway}px`,
            '--sway-time': `${drop.swayTime}s`,
            '--tilt': `${drop.tilt}deg`,
            '--spin': `${drop.spin}deg`,
            '--drift': `${drop.drift}px`,
            '--peak': drop.peak
          }}
        >
          <img src={featherImages[drop.image]} alt="" />
        </span>
      ))}
    </div>
  )
}

const sceneIcons = [MessageSquareText, Sparkles, Mic2, Eye]
const featureIcons = [MonitorUp, MessageSquareText, Sparkles, Mic2, Eye, Package]

const copy = {
  en: {
    lang: 'en',
    nav: {
      aria: 'Main navigation',
      brandAria: 'Epilogue home',
      concept: 'Concept',
      scenes: 'Scenes',
      features: 'Features',
      signup: 'Download'
    },
    languageToggle: {
      current: 'EN',
      ariaLabel: 'Switch language to Chinese'
    },
    hero: {
      eyebrow: ['SHINKU ON DESKTOP', 'AFTER STORY ONLINE'],
      lede: 'After the story ends, Shinku stays on your desktop.',
      subcopy:
        'A single-character desktop pet. Chinese on screen, Japanese when she speaks. Connect any OpenAI-compatible chat API. Voice and screen-glancing stay optional.',
      secondaryCta: 'Explore the concept',
      characterAria: 'Shinku desktop pet',
      characterAlt: 'Shinku anime desktop companion',
      terminalTitle: 'SCREEN_GLANCE.LOG',
      terminalStrong: 'Still at the desk / code on screen / late hour',
      terminalText: '……You are still up. Rest a little, okay?',
      dialogueSpeaker: 'Shinku',
      dialogueText: '……I am awake. Let us get through today together.'
    },
    beatsAria: 'Product rhythm',
    beats: ['Window opens', 'She stays', 'You type', 'She answers'],
    concept: {
      kicker: 'PRODUCT THESIS',
      title: 'One character on the desktop, not another chat tab.',
      body:
        'Epilogue is the desktop pet built around Shinku. The first launch asks for a chat API. Replies appear in Chinese beside the portrait, and can be spoken in Japanese. On a timer she may glance at the screen and decide whether to speak. Text chat works before any voice pack is installed.',
      artAria: 'Shinku stays on the desktop as a portrait',
      portraitAlt: 'Shinku on the desktop',
      caption: 'on the desktop'
    },
    scenesHeading: {
      kicker: 'HOW SHE STAYS',
      title: 'Four things she actually does.'
    },
    scenes: [
      {
        title: 'Talk through your own API',
        kicker: 'OpenAI / relay / Ollama',
        copy:
          'The first window asks for an API address, key, and model. Pick a model from the list, test the connection, then start chatting.'
      },
      {
        title: 'Portraits follow the line',
        kicker: 'Ten emotions / changing stills',
        copy:
          'Each reply carries an emotion. The portrait switches with the line, and the same mood can show a different still.'
      },
      {
        title: 'Japanese voice, optional',
        kicker: 'GPT-SoVITS / a switch',
        copy:
          'When voice is on, she speaks the Japanese line. Turn it off and the Chinese text still arrives. A failed voice never blocks the chat.'
      },
      {
        title: 'She may glance at the screen',
        kicker: 'About every 90 seconds / often quiet',
        copy:
          'On a timer she can look at the desktop and speak only if something changed. Typing, a recent message, or a private window keeps her quiet.'
      }
    ],
    featuresHeading: {
      kicker: 'WHAT IT CAN DO',
      title: 'A desktop character, with the extras left optional.'
    },
    features: [
      { label: 'Frameless always-on-top window', text: 'Drag her anywhere. Double-click opens history. The tray holds settings and quit.' },
      { label: 'Input under the portrait', text: 'Enter sends. You do not open the history panel just to say something.' },
      { label: 'Chinese on screen', text: 'The bubble and the log show Chinese. Japanese is only for speech.' },
      { label: 'Voice you can switch off', text: 'Off means no speech request at all. On, text appears first and audio follows.' },
      { label: 'Screen glance you can turn off', text: 'Set the interval, whether a message resets the timer, and how long she stays quiet. Screenshots are not saved.' },
      { label: 'Install only what you need', text: 'Windows pack: the pet itself, an optional voice engine, and an optional local chat installer.' }
    ],
    demo: {
      kicker: 'ON THE DESKTOP',
      title: 'She sits in the corner and answers like she is still here.',
      body:
        'The portrait changes with the line. A bubble types the Chinese reply. If voice is on, Japanese follows. If the screen has not changed, she stays quiet.',
      boardAria: 'Desktop pet preview',
      gameLabel: 'SCREEN GLANCE',
      gameTitle: 'Still writing, late',
      gameText: '……It is late. Rest a little first.',
      readLabel: 'ON SCREEN',
      readTitle: 'Chinese shows in the bubble.',
      readText: 'Japanese is spoken only when voice is on.',
      characterAlt: 'Shinku desktop pet preview'
    },
    download: {
      baidu: 'Baidu Netdisk',
      github: 'GitHub'
    },
    signup: {
      kicker: 'WINDOWS',
      title: 'Download Shinku for Windows.',
      body: 'Baidu Netdisk file ShinkuPet-Windows.zip, extraction code 0721. Unzip the outer archive first: the core pet is required, the voice engine and local chat installer are optional. GitHub has the source.'
    }
  },
  zh: {
    lang: 'zh-CN',
    nav: {
      aria: '主导航',
      brandAria: 'Epilogue 首页',
      concept: '理念',
      scenes: '场景',
      features: '能力',
      signup: '下载'
    },
    languageToggle: {
      current: '中文',
      ariaLabel: 'Switch language to English'
    },
    hero: {
      eyebrow: ['SHINKU ON DESKTOP', 'AFTER STORY ONLINE'],
      lede: '故事结束后，真红留在你的桌面上。',
      subcopy:
        '单角色桌宠。屏幕上是中文，开口时是日语。聊天接任意 OpenAI 兼容接口。语音和看屏幕都可以不装、不打开。',
      secondaryCta: '了解产品理念',
      characterAria: '真红桌宠',
      characterAlt: '真红桌面角色',
      terminalTitle: 'SCREEN_GLANCE.LOG',
      terminalStrong: '还在桌前 / 屏幕上是代码 / 已经很晚',
      terminalText: '……这么晚了，先休息一下吧。',
      dialogueSpeaker: '真红',
      dialogueText: '……嗯，醒了哦。今天也一起好好过吧。'
    },
    beatsAria: '产品节奏',
    beats: ['窗口打开', '她留在桌面', '你输入', '她回答'],
    concept: {
      kicker: 'PRODUCT THESIS',
      title: '一个留在桌面上的角色，而不是再开一个聊天页。',
      body:
        'Epilogue 是围绕二阶堂真红做的桌宠。第一次启动先填聊天 API。回复用中文显示在立绘旁边，需要时再用日语朗读。她也可以隔一会儿看一眼屏幕，决定要不要开口。不装语音包，文字聊天也能用。',
      artAria: '真红以立绘留在桌面',
      portraitAlt: '真红桌面立绘',
      caption: '留在桌面'
    },
    scenesHeading: {
      kicker: 'HOW SHE STAYS',
      title: '她实际会做的四件事。'
    },
    scenes: [
      {
        title: '用你自己的接口聊天',
        kicker: 'OpenAI / 中转站 / Ollama',
        copy: '开屏填写 API 地址、Key 和模型，获取模型列表并测试连接后即可开始。'
      },
      {
        title: '立绘跟着台词变',
        kicker: '十种情绪 / 同情绪换图',
        copy: '每一句回复带一个情绪。立绘随台词切换，同一种心情也可以换成另一张。'
      },
      {
        title: '日语语音，可以关掉',
        kicker: 'GPT-SoVITS / 开关',
        copy: '打开语音时她朗读对应的日语。关掉之后中文照样出现。语音失败不会挡住文字。'
      },
      {
        title: '可以看一眼屏幕',
        kicker: '默认约 90 秒 / 经常不说话',
        copy: '到点才看桌面，画面没变化就保持安静。你正在打字、刚发过消息，或是私密窗口，她会跳过。'
      }
    ],
    featuresHeading: {
      kicker: 'WHAT IT CAN DO',
      title: '桌面上的角色，其余能力按需打开。'
    },
    features: [
      { label: '无边框置顶窗口', text: '可以拖动。双击打开聊天记录。托盘里有设置和退出。' },
      { label: '立绘下方就能输入', text: 'Enter 发送。不用先打开聊天记录才能说话。' },
      { label: '屏幕上是中文', text: '气泡和记录显示中文。日语只用于朗读。' },
      { label: '语音可以关掉', text: '关闭后不再请求语音。打开时先出文字，再播放声音。' },
      { label: '看屏幕可以关掉', text: '间隔、发消息是否重新计时、静默多久都可以改。截图不保存在本地。' },
      { label: '只装你需要的部分', text: 'Windows 包里是本体、可选语音引擎、可选本地聊天安装器。' }
    ],
    demo: {
      kicker: 'ON THE DESKTOP',
      title: '她坐在角落里，像还在身边回答。',
      body: '立绘随台词更换。气泡逐字打出中文。打开语音后才朗读日语。屏幕没什么新变化时，她保持安静。',
      boardAria: '桌宠使用预览',
      gameLabel: 'SCREEN GLANCE',
      gameTitle: '还在写，已经很晚',
      gameText: '……这么晚了，先休息一下吧。',
      readLabel: 'ON SCREEN',
      readTitle: '中文显示在气泡里。',
      readText: '日语只在打开语音时朗读。',
      characterAlt: '真红桌宠预览'
    },
    download: {
      baidu: '百度网盘',
      github: 'GitHub'
    },
    signup: {
      kicker: 'WINDOWS',
      title: '下载 Windows 版真红桌宠。',
      body: '百度网盘文件 ShinkuPet-Windows.zip，提取码 0721。请先解压外层压缩包：本体必装，语音引擎和本地聊天安装器可选。GitHub 上是源码。'
    }
  }
}

const createIconItems = (items, icons) => items.map((item, index) => ({
  ...item,
  icon: icons[index]
}))

function DownloadChoices({ labels }) {
  return (
    <>
      <a className="primary-cta" href={BAIDU_URL} target="_blank" rel="noopener noreferrer">
        <span>{labels.baidu}</span>
        <ChevronRight aria-hidden="true" size={19} />
      </a>
      <a className="source-cta" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
        <span>{labels.github}</span>
        <ChevronRight aria-hidden="true" size={19} />
      </a>
    </>
  )
}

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
        <FeatherFall />

        <nav className="topbar" aria-label={t.nav.aria} data-rise>
          <a className="brand-mark" href="#top" aria-label={t.nav.brandAria}>
            <span className="brand-sigil">E</span>
            <span>Epilogue</span>
          </a>
          <div className="topbar-actions">
            <div className="nav-links">
              <a href="#concept">{t.nav.concept}</a>
              <a href="#scenes">{t.nav.scenes}</a>
              <a href="#features">{t.nav.features}</a>
              <details className="download-menu">
                <summary>{t.nav.signup}</summary>
                <div className="download-options">
                  <a href={BAIDU_URL} target="_blank" rel="noopener noreferrer">{t.download.baidu}</a>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">{t.download.github}</a>
                </div>
              </details>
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
            <h1 id="hero-title" data-rise>Epilogue</h1>
            <p className="hero-lede" data-rise>
              {t.hero.lede}
            </p>
            <p className="hero-subcopy" data-rise>
              {t.hero.subcopy}
            </p>
            <div className="hero-actions" data-rise>
              <DownloadChoices labels={t.download} />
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
            <img src={conceptPortrait} alt={t.concept.portraitAlt} />
            <span>{t.concept.caption}</span>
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
        <div className="signup-actions">
          <DownloadChoices labels={t.download} />
        </div>
      </section>
    </main>
  )
}

export default App
