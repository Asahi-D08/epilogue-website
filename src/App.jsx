import { useEffect, useRef } from 'react'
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

const scenes = [
  {
    icon: Gamepad2,
    title: '陪你打游戏',
    kicker: '攻略 / 复盘 / 队友情绪安抚',
    copy: '读屏识别任务目标、Boss 机制和背包状态，边玩边给出不打断节奏的建议。'
  },
  {
    icon: BookOpen,
    title: '陪你读书',
    kicker: '摘录 / 解释 / 章节陪跑',
    copy: '把长段材料拆成可理解的笔记，在你停顿时接住问题，也记得你刚刚读到哪里。'
  },
  {
    icon: BriefcaseBusiness,
    title: '陪你工作',
    kicker: '会议 / 草稿 / 任务整理',
    copy: '停在桌面边缘，帮你把屏幕上的信息整理成下一步行动，而不是再开一个复杂工具。'
  },
  {
    icon: Eye,
    title: '读取你的屏幕',
    kicker: '上下文 / 多模态 / 低侵入',
    copy: '理解截图、窗口和图片输入，知道你正在面对什么，再决定要不要开口。'
  }
]

const features = [
  { icon: MonitorUp, label: '透明置顶桌宠', text: '像游戏 HUD 一样常驻，不挡住主要窗口。' },
  { icon: Search, label: '攻略查找', text: '把关卡、报错、术语变成可执行的短建议。' },
  { icon: MessageSquareText, label: '流式聊天', text: '回复逐字出现，保留角色感和陪伴节奏。' },
  { icon: Mic2, label: '语音对话', text: '语音输入和朗读输出，让角色像在旁边说话。' },
  { icon: Image, label: '图片理解', text: '截图、题目、界面都可以成为对话上下文。' },
  { icon: Sparkles, label: '皮肤系统', text: '角色外观独立于能力，可持续扩展不同陪伴形象。' }
]

const beats = [
  '战斗结束',
  '回到桌面',
  '角色仍在',
  '下一章开始'
]

function App() {
  const rootRef = useRef(null)
  const heroRef = useRef(null)
  const cursorRef = useRef(null)
  const characterRef = useRef(null)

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

        <nav className="topbar" aria-label="主导航" data-rise>
          <a className="brand-mark" href="#top" aria-label="epilogue 首页">
            <span className="brand-sigil">E</span>
            <span>epilogue</span>
          </a>
          <div className="nav-links">
            <a href="#concept">理念</a>
            <a href="#scenes">场景</a>
            <a href="#features">能力</a>
            <a href={CONSOLE_URL}>预约</a>
          </div>
        </nav>

        <div id="top" className="hero-content">
          <div className="hero-copy">
            <div className="episode-label" data-rise>
              <span>FINAL QUEST CLEARED</span>
              <span>AFTER STORY ONLINE</span>
            </div>
            <h1 id="hero-title" data-rise>epilogue</h1>
            <p className="hero-lede" data-rise>
              游戏结束后，她仍在桌面陪你继续下一章。
            </p>
            <p className="hero-subcopy" data-rise>
              epiloguebot 是一个从 Demo 桌宠长出来的 AI 角色：会聊天、能看屏幕、能听你说话，
              在游戏、阅读和工作之间保持同一个陪伴身份。
            </p>
            <div className="hero-actions" data-rise>
              <a className="primary-cta" href={CONSOLE_URL}>
                <span>预约注册</span>
                <ChevronRight aria-hidden="true" size={19} />
              </a>
              <a className="ghost-cta" href="#concept">
                了解产品理念
              </a>
            </div>
          </div>

          <div className="hero-character" aria-label="epiloguebot 桌面角色形象">
            <div className="hud-window terminal-window" data-panel>
              <span className="window-title">SCREEN_CONTEXT.LOG</span>
              <strong>识别到：Boss 二阶段 / 血瓶不足 / 队友倒地</strong>
              <p>建议：先拉开距离，等硬直后补一次控制。</p>
            </div>
            <div className="character-stage" data-panel>
              <div className="star-bit bit-a" aria-hidden="true" />
              <div className="star-bit bit-b" aria-hidden="true" />
              <div className="star-bit bit-c" aria-hidden="true" />
              <img ref={characterRef} src={character} alt="epiloguebot 动漫桌面角色" />
            </div>
            <div className="hud-window dialogue-window" data-panel>
              <span className="speaker">epiloguebot</span>
              <p>结算画面关掉以后，我还在。下一局、下一页、下一封邮件，都可以叫我。</p>
            </div>
          </div>
        </div>

        <div className="beat-strip" aria-label="产品节奏">
          {beats.map((beat, index) => (
            <span key={beat} data-rise>
              <b>{String(index + 1).padStart(2, '0')}</b>
              {beat}
            </span>
          ))}
        </div>
      </section>

      <section id="concept" className="concept-section">
        <div className="section-kicker">PRODUCT THESIS</div>
        <div className="concept-layout">
          <div>
            <h2>不是游戏里的 NPC，而是结束后的同伴。</h2>
            <p>
              epilogue 的设计理念来自“结尾之后的故事”。很多 AI 工具要求你切换窗口、整理上下文、
              重新解释自己在做什么；epiloguebot 反过来贴近桌面，以角色的方式观察当前场景，
              在你需要时给出短、准、带情绪温度的回应。
            </p>
          </div>
          <div className="concept-art" aria-label="合上的书本代表等待中的角色">
            <img src={bookClosed} alt="epiloguebot 待机书本形态" />
            <span>standby mode</span>
          </div>
        </div>
      </section>

      <section id="scenes" className="scenes-section">
        <div className="section-heading">
          <span className="section-kicker">COMPANION MODES</span>
          <h2>四种日常场景，同一个桌面角色。</h2>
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
          <span className="section-kicker">WHAT IT CAN DO</span>
          <h2>把聊天能力放进一个会陪伴的角色外壳。</h2>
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
          <span className="section-kicker">LIVE DESKTOP FEELING</span>
          <h2 id="demo-title">官网展示的不是后台系统，而是产品应该给人的第一感觉。</h2>
          <p>
            角色在右下角轻轻漂浮，攻略建议像游戏内通讯一样弹出；读书时变成批注伙伴，
            工作时则收起情绪，只留下下一步行动。
          </p>
        </div>
        <div className="demo-board" aria-label="产品使用场景预览">
          <div className="mock-screen game-screen">
            <span>QUEST CLEAR</span>
            <strong>深渊回廊 B3</strong>
            <p>还有隐藏宝箱，别急着退出。</p>
          </div>
          <div className="mock-screen read-screen">
            <span>READING NOTE</span>
            <strong>这段可以理解成：角色记忆开始覆盖现实。</strong>
            <p>我帮你整理成三条笔记。</p>
          </div>
          <img src={characterAlt} alt="epiloguebot 工作模式角色展示" />
        </div>
      </section>

      <section id="signup" className="signup-section">
        <div>
          <span className="section-kicker">NEXT BUILD</span>
          <h2>后台管理页接入前，先把产品气质立住。</h2>
          <p>
            注册按钮后续会连接你的后台管理系统。当前官网先承载品牌、设计理念和核心能力表达。
          </p>
        </div>
        <a className="primary-cta" href={CONSOLE_URL} aria-label="预约注册 epilogue">
          <span>预约注册</span>
          <ChevronRight aria-hidden="true" size={19} />
        </a>
      </section>
    </main>
  )
}

export default App
