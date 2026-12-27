import { useEffect, useRef, useState } from 'react'
import {
  aiPosterWorks,
  aiWorks,
  editingWorks,
  navItems,
  posterWorks,
  profile,
  strengths,
} from './content'
import CurvedCarousel from './vendor/CurvedCarousel'

function ArrowIcon({ direction = 'diagonal' }) {
  if (direction === 'down') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4v16M5.5 13.5 12 20l6.5-6.5" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  )
}

function DockIcon({ type }) {
  if (type === 'about') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="3.6" />
        <path d="M5.2 20c.4-4 2.7-6.2 6.8-6.2s6.4 2.2 6.8 6.2" />
      </svg>
    )
  }

  if (type === 'projects') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="6.4" height="6.4" rx="1" />
        <rect x="13.6" y="4" width="6.4" height="6.4" rx="1" />
        <rect x="4" y="13.6" width="6.4" height="6.4" rx="1" />
        <rect x="13.6" y="13.6" width="6.4" height="6.4" rx="1" />
      </svg>
    )
  }

  if (type === 'strengths') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 2.6 5.4 6 .9-4.3 4.2 1 5.9-5.3-2.8-5.3 2.8 1-5.9-4.3-4.2 6-.9L12 3Z" />
      </svg>
    )
  }

  if (type === 'contact') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="5.5" width="17" height="13" rx="3" />
        <path d="m5.5 8 6.5 5 6.5-5" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 10.2 12 4l8 6.2v9.3a.8.8 0 0 1-.8.8h-4.7v-5.6H9.5v5.6H4.8a.8.8 0 0 1-.8-.8v-9.3Z" />
    </svg>
  )
}

function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeIndex = Math.max(
    0,
    navItems.findIndex((item) => item.href.slice(1) === activeSection),
  )

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${
        menuOpen ? 'is-open' : ''
      } ${
        ['about', 'projects', 'strengths'].includes(activeSection)
          ? 'is-on-light'
          : ''
      }`}
    >
      <a className="brand-mark" href="#top" aria-label="回到首页">
        <span className="brand-symbol">
          <i />
          <i />
        </span>
        <span className="brand-copy">
          <strong>{profile.englishName}</strong>
          <small>CONTENT PORTFOLIO</small>
        </span>
      </a>

      <nav
        className={`main-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label="主导航"
        style={{ '--active-index': activeIndex }}
      >
        {navItems.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            className={activeSection === item.href.slice(1) ? 'is-active' : ''}
            onClick={() => setMenuOpen(false)}
            aria-label={item.label}
            title={item.label}
          >
            <span className="nav-icon">
              <DockIcon
                type={item.href === '#about' ? 'about' : item.href.slice(1)}
              />
            </span>
            <span className="nav-label">{item.label}</span>
          </a>
        ))}
      </nav>

      <a className="header-contact" href={`mailto:${profile.email}`}>
        SAY HELLO
        <ArrowIcon />
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-media">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="./images/hero-motionsites-poster.jpg"
          aria-hidden="true"
        >
          <source src="./media/hero-motionsites.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />
        <div className="hero-glow" />
      </div>

      <div className="hero-inner page-shell">
        <div className="hero-stage">
          <div className="hero-lockup hero-enter">
            <span className="hero-gem" aria-hidden="true">
              <svg viewBox="0 0 26 26">
                <path d="M13 1.8 24.2 13 13 24.2 1.8 13 13 1.8Z" />
                <path d="M1.8 13h22.4M13 1.8v22.4M7.6 13 13 24.2 18.4 13 13 1.8" />
              </svg>
            </span>
            <div>
              <strong>{profile.englishName}</strong>
              <small>PORTFOLIO · PRESENTS</small>
            </div>
          </div>

          <p className="hero-role hero-enter">
            新媒体运营 <span>/</span> AI 创意 · 商业剪辑 · 视觉设计
          </p>

          <h1 className="hero-title" aria-label="让内容，有回响">
            <span className="title-line title-line-light hero-enter">
              让内容
            </span>
            <span className="title-line title-line-bold hero-enter">
              有回响<span className="title-punctuation">。</span>
            </span>
          </h1>

          <p className="hero-subtitle hero-enter">
            以创意、剪辑与视觉，
            <br />
            讲述品牌被看见、也被记住的方式。
          </p>

          <a className="hero-oval-cta hero-enter" href="#projects">
            <span>探索作品</span>
            <small>EXPLORE WORKS</small>
            <ArrowIcon />
          </a>
        </div>
      </div>

      <div className="hero-gallery-bar hero-enter">
        <div className="hero-bar-left">
          <a href={`mailto:${profile.email}`}>EMAIL</a>
          <a href="#contact">WECHAT</a>
          <a href="#projects">XIAOHONGSHU</a>
        </div>
        <a className="hero-scroll-link" href="#about">
          <span>SCROLL</span>
          <small>TO EXPLORE</small>
          <i>
            <ArrowIcon direction="down" />
          </i>
        </a>
        <div className="hero-bar-right">
          <span>HANGZHOU · CN</span>
          <span>OPEN TO OPPORTUNITIES</span>
          <i aria-hidden="true">
            <b />
            <b />
            <b />
            <b />
          </i>
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ index, eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading ${light ? 'is-light' : ''}`}>
      <div className="section-heading-top reveal">
        <span className="section-index">{index}</span>
        <span className="section-eyebrow">{eyebrow}</span>
      </div>
      <div className="section-heading-main">
        <h2 className="reveal">{title}</h2>
        {description && <p className="reveal">{description}</p>}
      </div>
    </div>
  )
}

function About() {
  return (
    <section className="about section-pad" id="about">
      <div className="page-shell">
        <SectionHeading
          index="01"
          eyebrow="ABOUT ME / 关于我"
          title={
            <>
              用策略理解品牌，
              <br />
              用感受理解人。
            </>
          }
          description="我既在意内容的第一眼吸引力，也在意它在用户心里停留了多久。"
        />

        <div className="about-grid">
          <div className="about-portrait-wrap reveal">
            <div className="portrait-frame">
              <div className="portrait-overlay" />
              <span className="portrait-caption">
                {profile.location}
                <br />
                OPEN TO OPPORTUNITIES
              </span>
            </div>
            <div className="portrait-note">
              <span>MY BELIEF</span>
              <p>“{profile.profileNote}”</p>
            </div>
            <span className="portrait-stamp">
              CONTENT
              <br />
              WITH
              <br />
              INTENT.
            </span>
          </div>

          <div className="about-content">
            <div className="about-intro reveal">
              <span className="about-small-label">你好，我是 {profile.name}</span>
              <h3>{profile.role}</h3>
              <p>{profile.intro}</p>
            </div>

            <div className="about-contact-row reveal">
              <a href={`mailto:${profile.email}`}>
                <span>EMAIL</span>
                {profile.email}
              </a>
              <div>
                <span>WECHAT</span>
                {profile.wechat}
              </div>
              <div>
                <span>BASE</span>
                {profile.location}
              </div>
            </div>

            <div className="stats-grid">
              {profile.stats.map((stat, index) => (
                <div
                  className="stat-card reveal"
                  key={stat.label}
                  style={{ '--delay': `${index * 70}ms` }}
                >
                  <div className="stat-value">
                    <strong>{stat.value}</strong>
                    <span>{stat.unit}</span>
                  </div>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="experience-block">
          <div className="experience-title reveal">
            <span>EXPERIENCE</span>
            <h3>一路走来，<br />始终和内容有关。</h3>
          </div>
          <div className="experience-list">
            {profile.experience.map((item) => (
              <article className="experience-item reveal" key={item.time}>
                <time>{item.time}</time>
                <div>
                  <h4>{item.company}</h4>
                  <span>{item.title}</span>
                </div>
                <p>{item.description}</p>
                <span className="experience-plus">＋</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function WorkGroupHeading({ number, english, title, description }) {
  return (
    <div className="work-group-heading reveal">
      <div className="work-group-label">
        <span>{number}</span>
        <p>{english}</p>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 7 8 5-8 5V7Z" />
    </svg>
  )
}

function VideoWorkCard({ work, onOpen, className = '' }) {
  return (
    <article className={`video-work ${className} reveal`}>
      <button
        className="video-work-button"
        type="button"
        onClick={() => onOpen(work)}
        aria-label={`播放作品：${work.title}`}
      >
        <div className="video-work-visual">
          <img
            src={work.cover || work.poster}
            alt={`${work.title}，${work.category}视频封面`}
            loading="lazy"
          />
          <div className="video-work-shade" />
          <span className="video-work-number">{work.number}</span>
          <span className="video-play">
            <PlayIcon />
          </span>
          <div className="video-work-title">
            <small>{work.subtitle}</small>
            <h4>{work.title}</h4>
          </div>
        </div>
        <div className="video-work-info">
          <p>{work.description}</p>
          <span>
            {work.meta}
            <ArrowIcon />
          </span>
        </div>
      </button>
    </article>
  )
}

function WorkModal({ work, onClose }) {
  const [mediaError, setMediaError] = useState(false)

  useEffect(() => {
    if (!work) return undefined

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    setMediaError(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [work, onClose])

  if (!work) return null

  return (
    <div className="work-modal" role="presentation" onMouseDown={onClose}>
      <div
        className="work-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label={work.title}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="work-modal-close"
          type="button"
          onClick={onClose}
          aria-label="关闭作品预览"
        >
          <span />
          <span />
        </button>

        <div className={`work-modal-media ${work.video ? 'is-video' : 'is-image'}`}>
          {work.video ? (
            <>
              <video
                key={work.video}
                src={work.video}
                poster={work.poster}
                controls
                autoPlay
                playsInline
                onError={() => setMediaError(true)}
              />
              {mediaError && (
                <p className="media-error">
                  当前浏览器无法直接播放该视频，可点击下方按钮打开原文件。
                </p>
              )}
            </>
          ) : (
            <img src={work.poster} alt={work.title} />
          )}
        </div>

        <aside className="work-modal-copy">
          <span>{work.category}</span>
          <h3>{work.title}</h3>
          <p>{work.description}</p>
          <div className="work-modal-tags">
            {(work.tags || [work.subtitle]).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <a
            href={work.video || work.poster}
            target="_blank"
            rel="noreferrer"
            download
          >
            打开原始文件
            <ArrowIcon />
          </a>
        </aside>
      </div>
    </div>
  )
}

function Projects() {
  const [activeWork, setActiveWork] = useState(null)
  const carouselInteractionRef = useRef(null)
  const closeWork = () => setActiveWork(null)
  const imageWorks = [...aiPosterWorks, ...posterWorks]
  const carouselItems = imageWorks.map((work) => ({
    title: work.title,
    image: {
      src: new URL(work.poster, window.location.href).href,
      alt: work.title,
    },
  }))

  useEffect(() => {
    const region = carouselInteractionRef.current?.querySelector('[role="region"]')
    if (!region) return undefined

    let lastWheelStep = 0
    const handleWheel = (event) => {
      const horizontalDelta = Math.abs(event.deltaX)
      const verticalDelta = Math.abs(event.deltaY)
      const isHorizontalGesture =
        horizontalDelta > 0 && horizontalDelta >= verticalDelta * 0.75
      const isShiftWheel = event.shiftKey && verticalDelta > 0

      if (!isHorizontalGesture && !isShiftWheel) return

      event.preventDefault()
      const delta = isHorizontalGesture ? event.deltaX : event.deltaY
      const now = performance.now()
      if (Math.abs(delta) < 1 || now - lastWheelStep < 90) return
      lastWheelStep = now

      region.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: delta > 0 ? 'ArrowRight' : 'ArrowLeft',
          bubbles: true,
          cancelable: true,
        }),
      )
    }

    region.addEventListener('wheel', handleWheel, { passive: false })
    return () => region.removeEventListener('wheel', handleWheel)
  }, [])

  return (
    <section className="projects section-pad" id="projects">
      <div className="page-shell">
        <SectionHeading
          index="02"
          eyebrow="SELECTED WORK / 精选作品"
          title={
            <>
              创意有锋芒，
              <br />
              表达有回响。
            </>
          }
          description="16 件精选作品，涵盖 AI 创意广告、AI 产品海报、商业视频剪辑与平面视觉设计。点击作品可站内完整查看。"
        />

        <div className="work-group">
          <WorkGroupHeading
            number="01"
            english="AI CREATIVE LAB"
            title="AI 创意广告"
            description="用生成式影像验证创意想象，从品牌调性、故事氛围到镜头语言，探索内容表达的新可能。"
          />
          <div className="ai-works-grid">
            {aiWorks.map((work) => (
              <VideoWorkCard
                key={work.number}
                work={work}
                onOpen={setActiveWork}
                className="video-work--ai"
              />
            ))}
          </div>
        </div>

        <div className="work-group work-group--image-gallery">
          <WorkGroupHeading
            number="02"
            english="CURVED IMAGE GALLERY"
            title="AI 产品与平面视觉"
            description="拖动或等待弧形画廊自动流动，浏览 AI 美妆概念海报、品牌物料与商业平面设计。"
          />
          <div className="curved-carousel-frame reveal">
            <div className="curved-carousel-head">
              <span>08 IMAGE WORKS</span>
              <p>拖动浏览 · 使用方向键切换 · 空格暂停</p>
            </div>
            <div ref={carouselInteractionRef}>
              <CurvedCarousel
                items={carouselItems}
                curve={0.55}
                autoplay
                speed={18}
                direction="Left"
                showCaptions
                showNumbers
                cardWidth={270}
                cardHeight={380}
                gap={34}
                radius={12}
                momentum={0.92}
                paper="#efefed"
                cardBorder="rgba(17, 17, 19, 0.24)"
                captionSize={13}
                captionWeight={500}
                captionColor="#f7f4ee"
                numberSize={10}
                captionPadding={17}
                captionFade={0.68}
                style={{
                  width: '100%',
                  height: 'clamp(430px, 39vw, 640px)',
                }}
              />
            </div>
          </div>

          <div className="image-work-index reveal">
            {imageWorks.map((work, index) => (
              <button
                type="button"
                key={`${work.title}-${index}`}
                onClick={() => setActiveWork(work)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <small>{work.category}</small>
                  <strong>{work.title}</strong>
                </div>
                <ArrowIcon />
              </button>
            ))}
          </div>
        </div>

        <div className="work-group work-group--editing">
          <WorkGroupHeading
            number="03"
            english="VIDEO EDITING"
            title="商业剪辑作品"
            description="从信息流转化到游戏二创，在节奏、画面与传播目的之间寻找平衡，让剪辑真正服务于内容。"
          />
          <div className="editing-works-grid">
            {editingWorks.map((work) => (
              <VideoWorkCard
                key={work.number}
                work={work}
                onOpen={setActiveWork}
                className={work.className}
              />
            ))}
            <div className="editing-note reveal">
              <span>08</span>
              <small>VIDEO WORKS</small>
              <p>
                剪辑不是素材的排列组合，
                <br />
                而是对注意力和情绪的重新设计。
              </p>
              <i />
            </div>
          </div>
        </div>

        <div className="projects-footer reveal">
          <p>8 支视频作品 · 8 组视觉设计 · 持续更新中</p>
          <a href={`mailto:${profile.email}`}>
            获取完整作品集
            <ArrowIcon />
          </a>
        </div>
      </div>

      <WorkModal work={activeWork} onClose={closeWork} />
    </section>
  )
}

function Strengths() {
  return (
    <section className="strengths section-pad" id="strengths">
      <div className="page-shell">
        <SectionHeading
          index="03"
          eyebrow="WHAT I BRING / 个人优势"
          title={
            <>
              策略在前，创意在线，
              <br />
              执行落地。
            </>
          }
          description="既能独立推进，也能让不同角色围绕同一个目标高效协作。"
        />

        <div className="strengths-grid">
          {strengths.map((strength, index) => (
            <article
              className="strength-card reveal"
              key={strength.number}
              style={{ '--delay': `${index * 80}ms` }}
            >
              <div className="strength-card-top">
                <span>{strength.number}</span>
                <i>＋</i>
              </div>
              <div className="strength-card-copy">
                <small>{strength.english}</small>
                <h3>{strength.title}</h3>
                <p>{strength.description}</p>
              </div>
              <div className="strength-tags">
                {strength.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="workflow-row reveal">
          <span>MY WORKFLOW</span>
          <div>
            <p>洞察</p>
            <i />
            <p>策略</p>
            <i />
            <p>创意</p>
            <i />
            <p>发布</p>
            <i />
            <p>复盘</p>
          </div>
          <small>从问题出发，以结果闭环。</small>
        </div>
      </div>
    </section>
  )
}

function LiveClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
    const update = () => setTime(formatter.format(new Date()))
    update()
    const timer = window.setInterval(update, 30_000)
    return () => window.clearInterval(timer)
  }, [])

  return <span>{time} / HANGZHOU</span>
}

function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <footer className="contact section-pad" id="contact">
      <div className="contact-noise" aria-hidden="true" />
      <div className="page-shell contact-shell">
        <div className="contact-top reveal">
          <span>04 / CONTACT</span>
          <LiveClock />
          <span>OPEN TO NEW OPPORTUNITIES</span>
        </div>

        <div className="contact-heading">
          <p className="reveal">如果你也在寻找一个懂内容、也懂结果的人</p>
          <h2>
            <span className="reveal">下一段好故事，</span>
            <span className="reveal contact-indent">从一次对话开始。</span>
          </h2>
        </div>

        <div className="contact-cta-row reveal">
          <a className="contact-mail" href={`mailto:${profile.email}`}>
            <span className="contact-mail-icon">
              <ArrowIcon />
            </span>
            <span>
              <small>DROP ME A LINE</small>
              {profile.email}
            </span>
          </a>

          <button className="copy-button" type="button" onClick={copyEmail}>
            {copied ? '邮箱已复制' : '复制邮箱'}
            <span>{copied ? '✓' : '＋'}</span>
          </button>
        </div>

        <div className="contact-bottom">
          <div className="contact-details reveal">
            <div>
              <span>WECHAT</span>
              <p>{profile.wechat}</p>
            </div>
            <div>
              <span>LOCATION</span>
              <p>{profile.location}</p>
            </div>
            <div>
              <span>RESPONSE</span>
              <p>通常在 24 小时内回复</p>
            </div>
          </div>

          <div className="social-links reveal">
            <a href="#top">小红书 <ArrowIcon /></a>
            <a href="#top">即刻 <ArrowIcon /></a>
            <a href="#top">微信 <ArrowIcon /></a>
          </div>
        </div>

        <div className="contact-footer">
          <span>© 2026 {profile.englishName}</span>
          <span>DESIGNED WITH INTENTION &amp; CARE</span>
          <a href="#top">
            BACK TO TOP
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20V4M5.5 10.5 12 4l6.5 6.5" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal')
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    revealItems.forEach((item) => revealObserver.observe(item))

    const sections = document.querySelectorAll('section[id], footer[id]')
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )

    sections.forEach((section) => navObserver.observe(section))

    const cursor = document.querySelector('.cursor-dot')
    const moveCursor = (event) => {
      cursor?.style.setProperty('--cursor-x', `${event.clientX}px`)
      cursor?.style.setProperty('--cursor-y', `${event.clientY}px`)
    }

    const hoverTargets = document.querySelectorAll('a, button')
    const activateCursor = () => cursor?.classList.add('is-hovering')
    const deactivateCursor = () => cursor?.classList.remove('is-hovering')

    window.addEventListener('pointermove', moveCursor, { passive: true })
    hoverTargets.forEach((target) => {
      target.addEventListener('pointerenter', activateCursor)
      target.addEventListener('pointerleave', deactivateCursor)
    })

    return () => {
      revealObserver.disconnect()
      navObserver.disconnect()
      window.removeEventListener('pointermove', moveCursor)
      hoverTargets.forEach((target) => {
        target.removeEventListener('pointerenter', activateCursor)
        target.removeEventListener('pointerleave', deactivateCursor)
      })
    }
  }, [])

  return (
    <>
      <div className="cursor-dot" aria-hidden="true" />
      <div className="page-grain" aria-hidden="true" />
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Strengths />
        <Contact />
      </main>
    </>
  )
}

export default App
