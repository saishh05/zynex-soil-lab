import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
export { default } from './SoilShowcase'

const paths: Record<string, ReactNode> = {
  shield: <><path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/></>,
  home: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.3"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.3"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.3"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.3"/></>,
  scan: <><path d="M4 9V5a1 1 0 0 1 1-1h4m6 0h4a1 1 0 0 1 1 1v4m0 6v4a1 1 0 0 1-1 1h-4m-6 0H5a1 1 0 0 1-1-1v-4M7 12h10"/></>,
  family: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-14a3 3 0 0 1 0 6m4 8v-2a4 4 0 0 0-3-3.87"/></>,
  book: <><path d="M12 6v14M3 5h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v13h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3Z"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 8-3 8-3 10h18c0-2-3-2-3-10m-8 13h4"/></>,
  moon: <path d="M20.8 14.5A9 9 0 0 1 9.5 3.2 9 9 0 1 0 20.8 14.5Z"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  alert: <><path d="M10.3 4.6 2.9 18a1.5 1.5 0 0 0 1.3 2.2h15.6a1.5 1.5 0 0 0 1.3-2.2L13.7 4.6a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 3.5v.1"/></>,
  phone: <path d="M7 3H4.5A1.5 1.5 0 0 0 3 4.6 17.5 17.5 0 0 0 19.4 21a1.5 1.5 0 0 0 1.6-1.5V17l-5-2-1.6 2a13 13 0 0 1-7.4-7.4L9 8 7 3Z"/>,
  card: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h3"/></>,
  message: <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3A7.5 7.5 0 1 1 20 11.5Z"/>,
  link: <><path d="m10 13 4-4m-6 7-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m2 6a3 3 0 0 0 4 0l4-4a3 3 0 0 0-4-4l-1 1"/></>,
  upload: <path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.1"/></>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  sparkle: <><path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/></>,
}

function Icon({ name, size = 20 }: { name: string, size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function ShieldArt() {
  return <svg className="hero-art" viewBox="0 0 360 286" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="halo"><stop stopColor="#04e7ca" stopOpacity=".28"/><stop offset="1" stopColor="#04e7ca" stopOpacity="0"/></radialGradient>
      <linearGradient id="face" x1="130" y1="58" x2="244" y2="212" gradientUnits="userSpaceOnUse"><stop stopColor="#14665f"/><stop offset="1" stopColor="#092731"/></linearGradient>
      <linearGradient id="edge" x1="128" y1="68" x2="241" y2="207" gradientUnits="userSpaceOnUse"><stop stopColor="#abfff0"/><stop offset=".47" stopColor="#21e8ca"/><stop offset="1" stopColor="#077b79"/></linearGradient>
      <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#6ef8e0" strokeOpacity=".085"/></pattern>
      <radialGradient id="fade"><stop stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
      <mask id="grid-fade"><ellipse cx="190" cy="143" rx="175" ry="143" fill="url(#fade)"/></mask>
      <filter id="glow"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <ellipse cx="190" cy="143" rx="174" ry="143" fill="url(#halo)"/>
    <rect width="360" height="286" fill="url(#grid)" mask="url(#grid-fade)"/>
    {[72, 94, 116].map((r) => <circle key={r} cx="190" cy="143" r={r} stroke="#64ffe4" strokeOpacity={r === 94 ? '.26' : '.17'} strokeDasharray={r === 116 ? '3 6' : undefined}/>)}
    <path d="M190 30v226M75 143h230" stroke="#64ffe4" strokeOpacity=".15" strokeDasharray="3 8"/>
    <path d="M190 66c20 13 38 19 60 24v43c0 43-26 70-60 87-34-17-60-44-60-87V90c22-5 40-11 60-24Z" stroke="#25ffdc" strokeWidth="6" opacity=".58" filter="url(#glow)"/>
    <path d="M190 66c20 13 38 19 60 24v43c0 43-26 70-60 87-34-17-60-44-60-87V90c22-5 40-11 60-24Z" fill="url(#face)" stroke="url(#edge)" strokeWidth="2.7"/>
    <path d="M190 77c17 10 32 16 50 20v36c0 36-20 60-50 76-30-16-50-40-50-76V97c18-4 33-10 50-20Z" stroke="#76ffe7" strokeOpacity=".38"/>
    <path d="m167 142 16 16 32-34" stroke="#28ffda" strokeWidth="8" opacity=".65" filter="url(#glow)"/>
    <path d="m167 142 16 16 32-34" stroke="#8dffe8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    <g fill="#68ffdf"><circle cx="96" cy="143" r="3"/><circle cx="284" cy="143" r="3"/><circle cx="227" cy="55" r="2.5"/><circle cx="154" cy="230" r="2.5"/><circle cx="285" cy="216" r="2" opacity=".55"/></g>
    <path d="M103 70v12m-6-6h12m170 7v12m-6-6h12M113 204v10m-5-5h10" stroke="#79ffe2" opacity=".7"/>
  </svg>
}

const nav = [
  { id: 'home', label: 'Dashboard', icon: 'home' },
  { id: 'scan', label: 'Scam Scanner', icon: 'scan' },
  { id: 'family', label: 'Family Guard', icon: 'family' },
  { id: 'quiz', label: 'Scam IQ', icon: 'book' },
  { id: 'alerts', label: 'Scam Alerts', icon: 'bell' },
] as const
type Page = typeof nav[number]['id'] | 'emergency'
type ScanMode = 'Message' | 'Link' | 'Screenshot'
const modes = [{ name: 'Message', icon: 'message' }, { name: 'Link', icon: 'link' }, { name: 'Screenshot', icon: 'upload' }] as const
const alerts = [
  { title: 'Fake UPI collect requests', detail: 'Scammers ask you to enter a UPI PIN to receive money.', advice: 'Never enter your UPI PIN to receive money. Decline unexpected collect requests and verify with the sender directly.', tag: 'High risk', icon: 'card', tone: 'red', hours: 2 },
  { title: 'Delivery SMS phishing', detail: 'Fake courier texts ask you to pay a small redelivery fee.', advice: 'Open the courier’s official app or website and check your tracking number there instead of using a message link.', tag: 'Be cautious', icon: 'message', tone: 'amber', hours: 6 },
  { title: 'Impersonation calls from “bank staff”', detail: 'Callers claim your account will be blocked unless you share an OTP.', advice: 'Hang up and use the number printed on your bank card or shown in the official app. Never share your OTP.', tag: 'High risk', icon: 'phone', tone: 'red', hours: 25 },
]
const members = [
  { name: 'Sunita Sharma', initials: 'SS', relation: 'Mother', tone: 'violet' },
  { name: 'Rajesh Sharma', initials: 'RS', relation: 'Father', tone: 'blue' },
]
const questions = [
  { title: 'Do you need a UPI PIN to receive money?', choices: ['Yes, for large amounts', 'No, never', 'Only from new contacts'], correct: 1, why: 'A UPI PIN authorizes money going out of your account, not money coming in.' },
  { title: 'A bank caller asks for an OTP. What should you do?', choices: ['Share it if they know my name', 'Ask them to call back later', 'Hang up and contact my bank directly'], correct: 2, why: 'No legitimate bank employee needs your OTP. Call the official number yourself.' },
  { title: 'A text says your parcel needs a small fee. How do you check?', choices: ['Use the courier’s official website or app', 'Follow the link in the message', 'Reply with my card details'], correct: 0, why: 'Verify delivery issues through the official courier website or app, not a link in a text.' },
]

function assess(text: string) {
  const rules = [
    { match: /(?:share|send|enter|provide|tell|confirm).{0,48}(?:\botp\b|upi pin|password|cvv|seed phrase)|(?:\botp\b|upi pin|cvv).{0,32}(?:receive|refund|share)/i, high: true, reason: 'It appears to ask for an OTP, PIN, or other private code. Never share these or enter a UPI PIN to receive money.' },
    { match: /anydesk|teamviewer|screen shar|remote access/i, high: true, reason: 'It mentions remote access or screen sharing. A stranger could use this to see or control your device.' },
    { match: /urgent|immediately|expir|blocked|suspend|act now|last chance|kyc/i, high: false, reason: 'It may be creating pressure to act quickly or claiming there is a problem with your account.' },
    { match: /lottery|won\b|prize|redelivery fee|processing fee|collect request|free gift|pay.*receive/i, high: false, reason: 'Unexpected prizes, fees, and payment requests are common scam tactics.' },
    { match: /bit\.ly|tinyurl|t\.co\/|http:\/\/|https?:\/\/(?:[^/\s@]+@|(?:\d{1,3}\.){3}\d{1,3})/i, high: false, reason: 'The link is shortened, unencrypted, or may hide its actual destination.' },
  ].filter(rule => rule.match.test(text))
  const risk = rules.some(rule => rule.high) || rules.length > 1 ? 2 : rules.length ? 1 : 0
  return { risk, reasons: rules.map(rule => rule.reason) }
}

function Score({ score }: { score: number }) {
  return <div className="score-gauge" role="img" aria-label={`Safety Score ${score} out of 100`}>
    <svg viewBox="0 0 142 142" aria-hidden="true"><circle cx="71" cy="71" r="59" fill="none" stroke="var(--track)" strokeWidth="9"/><circle cx="71" cy="71" r="59" fill="none" stroke="#119c82" strokeWidth="9" strokeLinecap="round" pathLength="100" strokeDasharray={`${score} 100`} transform="rotate(-90 71 71)"/></svg>
    <div><strong>{score}</strong><span>/ 100</span></div>
  </div>
}

function PanelTitle({ icon, title, action, onAction }: { icon: string, title: string, action?: string, onAction?: () => void }) {
  return <div className="flex flex-wrap items-center justify-between gap-x-3">
    <h2 className="flex items-center gap-2.5"><span className="title-icon"><Icon name={icon}/></span>{title}</h2>
    {action && <button className="text-link" onClick={onAction}>{action}<Icon name="chevron" size={16}/></button>}
  </div>
}

function AlertRow({ item, expanded, onClick }: { item: typeof alerts[number], expanded?: boolean, onClick: () => void }) {
  return <div className="border-b border-[var(--line)] last:border-0">
    <button className="alert-row" onClick={onClick} aria-expanded={!!expanded}>
      <span className={`tile ${item.tone}`}><Icon name={item.icon}/></span>
      <span className="row-copy"><strong>{item.title}</strong><span>{item.detail}</span></span>
      <span className="alert-meta"><span className={`badge ${item.tone}`}>{item.tag}</span><small>{new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(-Math.floor(item.hours / (item.hours >= 24 ? 24 : 1)), item.hours >= 24 ? 'day' : 'hour')}</small></span>
    </button>
    {expanded && <p className="inline-note mb-4">{item.advice}</p>}
  </div>
}

function MemberRows() {
  return members.map(member => <div className="member-row" key={member.name}>
    <span className={`avatar ${member.tone}`}>{member.initials}</span>
    <span className="row-copy"><strong>{member.name}</strong><span>{member.relation}</span></span>
    <span className="member-status"><Icon name="shield" size={15}/> Protected</span>
  </div>)
}

export function ScamShield() {
  const [page, setPage] = useState<Page>('home')
  const [dark, setDark] = useState(false)
  const [menu, setMenu] = useState(false)
  const [onboard, setOnboard] = useState(false)
  const [onboardStep, setOnboardStep] = useState(0)
  const [mode, setMode] = useState<ScanMode>('Message')
  const [text, setText] = useState('')
  const [link, setLink] = useState('')
  const [image, setImage] = useState<File>()
  const [result, setResult] = useState<ReturnType<typeof assess>>()
  const [error, setError] = useState('')
  const [reading, setReading] = useState(false)
  const [quiz, setQuiz] = useState<Record<number, number>>({})
  const [openAlert, setOpenAlert] = useState<number | null>(null)
  const [filter, setFilter] = useState('All alerts')
  const [steps, setSteps] = useState<number[]>([])
  const heading = useRef<HTMLHeadingElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const sidebar = useRef<HTMLElement>(null)
  const activeScan = useRef(0)
  const name = nav.find(item => item.id === page)?.label ?? 'Emergency Help'
  const rightAnswers = questions.filter((item, i) => quiz[i] === item.correct).length
  const score = 84 + rightAnswers * 4
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  useEffect(() => { document.title = `${name} · ScamShield` }, [name])
  useEffect(() => {
    if (onboard && !dialog.current?.open) dialog.current?.showModal()
    if (!onboard && dialog.current?.open) dialog.current.close()
  }, [onboard])
  useEffect(() => {
    if (menu) sidebar.current?.querySelector<HTMLButtonElement>('button[aria-current], button')?.focus()
  }, [menu])

  function closeMenu() {
    setMenu(false)
    menuButton.current?.focus()
  }

  function go(next: Page) {
    if (next !== page) { activeScan.current++; setReading(false) }
    setPage(next); setMenu(false); setOpenAlert(null)
    requestAnimationFrame(() => { heading.current?.focus({ preventScroll: true }); window.scrollTo(0, 0) })
  }

  async function scan(event: FormEvent) {
    event.preventDefault()
    setError('')
    if (mode === 'Link') {
      try {
        const value = link.trim()
        const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`)
        if (!['https:', 'http:'].includes(url.protocol) || (!url.hostname.includes('.') && !url.hostname.includes(':'))) throw new Error()
        setResult(assess(url.href))
      } catch { setError('Enter a valid web address, such as example.com.') }
    } else if (mode === 'Message' || text.trim()) {
      if (!text.trim()) { setError('Paste or type a message first.'); return }
      setResult(assess(text))
    } else if (image) {
      const job = ++activeScan.current
      setReading(true)
      try {
        const moduleUrl = 'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.esm.min.js'
        const { createWorker } = await import(/* @vite-ignore */ moduleUrl)
        const worker = await createWorker('eng', 1, {
          workerPath: 'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/worker.min.js',
          corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@6.0.0',
        })
        try {
          const { data } = await worker.recognize(image)
          if (job !== activeScan.current) return
          if (!data.text.trim()) setError('No readable text found. Try a clearer screenshot or paste the text below.')
          else setResult(assess(data.text))
        } finally { await worker.terminate() }
      } catch { if (job === activeScan.current) setError('Screenshot reading is unavailable. You can still paste the text below.') }
      finally { if (job === activeScan.current) setReading(false) }
    } else setError('Choose a screenshot or paste the text from it.')
  }

  useEffect(() => {
    if (result && page === 'scan') requestAnimationFrame(() => heading.current?.focus())
  }, [result, page])

  const intro = (tag: string, title: string, description: string) => <div className="page-intro">
    <div className="eyebrow">{tag}</div><h1 ref={heading} tabIndex={-1}>{title}</h1><p>{description}</p>
  </div>

  return <div className={`app ${dark ? 'dark-mode' : ''}`}>
    {menu && <button className="mobile-overlay" tabIndex={-1} aria-label="Close navigation" onClick={closeMenu}/>}
    <aside id="sidebar" ref={sidebar} className={`sidebar ${menu ? 'is-open' : ''}`} onKeyDown={e => {
      if (!menu) return
      if (e.key === 'Escape') closeMenu()
      if (e.key === 'Tab') {
        const buttons = sidebar.current?.querySelectorAll('button')
        if (!buttons?.length) return
        const first = buttons[0], last = buttons[buttons.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); (last as HTMLButtonElement).focus() }
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); (first as HTMLButtonElement).focus() }
      }
    }}>
      <button className="brand" onClick={() => go('home')} aria-label="ScamShield dashboard">
        <span className="brand-mark"><Icon name="shield" size={25}/></span><span>Scam<span className="brand-accent">Shield</span></span>
      </button>
      <nav aria-label="Main navigation" className="nav-list">
        <p className="nav-caption">WORKSPACE</p>
        {nav.map(item => <button key={item.id} className={`nav-item ${page === item.id ? 'active' : ''}`} aria-current={page === item.id ? 'page' : undefined} onClick={() => go(item.id)}><Icon name={item.icon}/>{item.label}{page === item.id && <span className="nav-dot"/>}</button>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card"><p><span/> NEED URGENT HELP?</p><button onClick={() => go('emergency')}><Icon name="alert" size={18}/> I’ve been scammed <Icon name="chevron" size={15}/></button></div>
        <div className="sidebar-footer"><Icon name="shield" size={16}/> Built for a safer India</div>
      </div>
    </aside>

    <div className="main-shell">
      <header className="topbar">
        <span className="flex items-center gap-3"><button ref={menuButton} className="icon-button mobile-menu" aria-label="Open navigation" aria-controls="sidebar" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name="menu"/></button><strong>{name}</strong></span>
        <div className="top-actions">
          <span className="status-pill"><i/> Safety toolkit</span>
          <button className="icon-button mobile-menu mobile-emergency" onClick={() => go('emergency')} aria-label="Emergency help"><Icon name="phone" size={19}/></button>
          <button className="icon-button" onClick={() => setDark(!dark)} aria-label="Dark mode" aria-pressed={dark}><Icon name={dark ? 'sun' : 'moon'} size={19}/></button>
          <button className="profile-button" aria-label="Welcome to ScamShield" onClick={() => { setOnboardStep(0); setOnboard(true) }}>AS</button>
        </div>
      </header>
      <main className="content">
        {page === 'home' && <>
          <div className="page-intro dashboard-intro">
            <div><div className="eyebrow"><Icon name="sparkle" size={14}/> YOUR SAFETY HUB</div><h1 ref={heading} tabIndex={-1}>{greeting}, Arjun</h1><p>Stay a step ahead of online scams and keep your loved ones safe.</p></div>
            <button className="text-link guide-link" onClick={() => { setOnboardStep(0); setOnboard(true) }}><Icon name="info" size={17}/> Quick guide</button>
          </div>
          <div className="dashboard-grid">
            <section className="hero">
              <ShieldArt/>
              <div className="hero-copy"><span className="hero-tag"><Icon name="scan" size={15}/> SCAM SCANNER</span>
                <h2>Think it might<br/>be a scam?</h2>
                <p>Check suspicious messages, links, or screenshots before you click or pay.</p>
                <button className="hero-button" onClick={() => { setResult(undefined); go('scan') }}><Icon name="scan" size={19}/> Check a message or link <Icon name="arrow" size={18}/></button>
              </div>
            </section>
            <section className="panel score-panel"><PanelTitle icon="shield" title="Safety Score"/>
              <Score score={score}/>
              <span className="score-label"><Icon name="check" size={14}/> Looking good</span>
              <p className="muted text-center">Boost your score with a quick <button className="inline-link" onClick={() => go('quiz')}>Scam IQ quiz</button>.</p>
            </section>
            <section className="panel">
              <PanelTitle icon="bell" title="Recent Scam Alerts" action="View all" onAction={() => go('alerts')}/>
              <p className="muted mt-1">Examples of common scams</p>
              <div className="mt-1">{alerts.slice(0, 2).map((item, i) => <AlertRow key={item.title} item={item} expanded={openAlert === i} onClick={() => setOpenAlert(openAlert === i ? null : i)}/>)}</div>
            </section>
            <section className="panel">
              <PanelTitle icon="family" title="Family Guard" action="View family" onAction={() => go('family')}/>
              <p className="muted mt-1">2 protected members · Demo</p>
              <div className="mt-1"><MemberRows/></div>
            </section>
          </div>
          <section className="emergency-strip">
            <span className="tile red"><Icon name="alert" size={22}/></span>
            <div><strong>Already sent money or shared details?</strong><p>Act quickly. We’ll guide you through what to do next.</p></div>
            <button className="outline-button danger-button" onClick={() => go('emergency')}>Get emergency help <Icon name="arrow" size={17}/></button>
          </section>
        </>}

        {page === 'scan' && (result ? <>
          {intro('SCAM SCANNER', 'Check results', 'A quick check for common warning signs, not a guarantee of safety.')}
          <section className="panel detail-panel space-y-5">
            <PanelTitle icon="shield" title={['No obvious warning signs', 'Use caution', 'High risk'][result.risk]}/>
            <div className="risk-meter" aria-label={`Risk level: ${['Low', 'Caution', 'High'][result.risk]}`} role="img">{['Low', 'Caution', 'High'].map((label, i) => <div key={label} className={`risk-${i} ${i === result.risk ? 'selected' : ''}`}><span/>{i === result.risk && <Icon name="check" size={16}/>} {label}</div>)}</div>
            <div><h3 className="mb-2">Why this result?</h3>{result.reasons.length ? <ul className="list-disc space-y-2 pl-5 muted">{result.reasons.map(reason => <li key={reason}>{reason}</li>)}</ul> : <p className="muted">This check didn’t find any of the warning signs it looks for. It cannot verify the sender, website, or payment request.</p>}</div>
            <p className="inline-note">If you’re unsure, contact the person or company using a number or app you already trust. Don’t share your OTP or UPI PIN.</p>
            <button className="primary-button" onClick={() => { setResult(undefined); setText(''); setLink(''); setImage(undefined); requestAnimationFrame(() => heading.current?.focus()) }}>Check something else <Icon name="arrow"/></button>
          </section>
        </> : <>
          {intro('SCAM SCANNER', 'Check a message or link', 'Pause before you click, pay, or share personal information.')}
          <form className="panel detail-panel space-y-5" onSubmit={scan}>
            <div className="segmented" aria-label="Scan type">{modes.map(item => <button type="button" aria-pressed={mode === item.name} disabled={reading} key={item.name} onClick={() => { setMode(item.name); setError('') }}><Icon name={item.icon} size={18}/>{item.name}</button>)}</div>
            {mode === 'Link' ? <label className="field-label">Website link<input value={link} onChange={e => setLink(e.target.value)} type="text" inputMode="url" placeholder="https://example.com" /></label> : <>
              {mode === 'Screenshot' && <label className="field-label">Choose a screenshot<input type="file" accept="image/png,image/jpeg,image/webp" disabled={reading} onChange={e => { setImage(e.target.files?.[0]); setError('') }}/><span className="muted font-normal">Reads English text on your device. The first scan downloads the text-reading tools.</span></label>}
              <label className="field-label">{mode === 'Message' ? 'Message text' : 'Or paste screenshot text'}<textarea value={text} onChange={e => setText(e.target.value)} rows={mode === 'Message' ? 6 : 3} placeholder="Paste suspicious text here…" disabled={reading}/></label>
            </>}
            <p className="muted flex items-center gap-2"><Icon name="info" size={18}/> Don’t include passwords, OTPs, or bank account details.</p>
            {error && <p className="error-copy" role="alert">{error}</p>}
            <button className="primary-button" disabled={reading}><Icon name="scan"/>{reading ? 'Reading screenshot…' : 'Check for warning signs'}</button>
          </form>
        </>)}

        {page === 'family' && <>
          {intro('FAMILY GUARD', 'Keep your family safer', 'See what a family safety overview can look like. This demo does not monitor anyone’s device.')}
          <div className="sub-grid">
            <section className="panel"><PanelTitle icon="family" title="Protected members"/><MemberRows/></section>
            <section className="panel"><PanelTitle icon="bell" title="Recent family alerts"/><div className="member-row"><span className="tile amber"><Icon name="message"/></span><span className="row-copy"><strong>Suspicious delivery message</strong><span>Sunita Sharma · Sample alert</span></span></div><p className="inline-note mt-3">Family tip: verify unexpected payment requests with a quick phone call.</p></section>
          </div>
        </>}

        {page === 'quiz' && <>
          {intro('SCAM IQ', 'Spot the scam', 'Build confidence with three short questions about everyday scams.')}
          <section className="panel detail-panel mb-5"><PanelTitle icon="book" title={`${Object.keys(quiz).length} of ${questions.length} answered`}/><p className="muted mt-2">{rightAnswers} correct · Your Safety Score is {score}/100 in this demo.</p></section>
          <div className="space-y-4">{questions.map((item, i) => <section className="panel detail-panel" key={item.title}>
            <span className="eyebrow">QUESTION {i + 1}</span><h2 className="mb-4 mt-2">{item.title}</h2>
            <div className="grid gap-2">{item.choices.map((choice, n) => <button className="choice" key={choice} aria-pressed={quiz[i] === n} onClick={() => setQuiz({ ...quiz, [i]: n })}>{choice}</button>)}</div>
            {quiz[i] !== undefined && <p className="inline-note mt-4" role="status"><strong>{quiz[i] === item.correct ? 'Correct! ' : 'Not quite. '}</strong>{item.why}</p>}
          </section>)}</div>
        </>}

        {page === 'alerts' && <>
          {intro('SCAM ALERTS', 'Stay ahead of scams', 'Browse sample scam alerts and learn what to look out for. For live updates, follow India’s official cyber safety channels.')}
          <section className="panel detail-panel">
            <div className="flex flex-wrap items-center justify-between gap-3"><PanelTitle icon="bell" title="Scam alerts feed"/><label className="flex flex-wrap items-center gap-2">Filter by risk<select value={filter} onChange={e => { setFilter(e.target.value); setOpenAlert(null) }}><option>All alerts</option><option>High risk</option><option>Be cautious</option></select></label></div>
            <div className="mt-3">{alerts.map((item, i) => (filter === 'All alerts' || item.tag === filter) && <AlertRow key={item.title} item={item} expanded={openAlert === i} onClick={() => setOpenAlert(openAlert === i ? null : i)}/>)}</div>
            <a className="text-link inline-flex mt-3" href="https://www.cybercrime.gov.in/" target="_blank" rel="noreferrer">National Cyber Crime Reporting Portal <Icon name="arrow" size={16}/></a>
            <a className="text-link inline-flex mt-1" href="https://www.cert-in.org.in/" target="_blank" rel="noreferrer">CERT-In advisories <Icon name="arrow" size={16}/></a>
          </section>
        </>}

        {page === 'emergency' && <>
          {intro('EMERGENCY HELP', 'I’ve been scammed', 'Take a breath. If money was lost, call for help immediately.')}
          <section className="emergency-strip mb-5"><span className="tile red"><Icon name="phone"/></span><div><strong>Call India’s cyber fraud helpline</strong><p>Report financial cyber fraud as soon as possible.</p></div><a className="primary-button" href="tel:1930"><Icon name="phone"/> Call 1930</a></section>
          <section className="panel detail-panel"><PanelTitle icon="check" title="What to do now"/>
            {[
              ['Stop contact and don’t send more money', 'Do not reply, click more links, or pay anyone promising to recover your money.'],
              ['Contact your bank or UPI provider', 'Use the official app or the number on your card. Ask them to block affected payment methods and dispute the transaction.'],
              ['Save the evidence', 'Keep screenshots, transaction IDs, phone numbers, and messages. Do not delete any conversations.'],
              ['File an official report', <>Report it at <a className="inline-link" href="https://www.cybercrime.gov.in/" target="_blank" rel="noreferrer">cybercrime.gov.in</a>. If you called 1930, keep your acknowledgement number.</>],
            ].map(([title, detail], i) => <div className="step-row" key={i}><span className="step-number">{i + 1}</span><div><h3>{title}</h3><p className="muted">{detail}</p></div><label><input type="checkbox" checked={steps.includes(i)} onChange={e => setSteps(e.target.checked ? [...steps, i] : steps.filter(n => n !== i))} aria-label={`Mark step ${i + 1} done`}/> Done</label></div>)}
          </section>
        </>}
      </main>
    </div>
    <dialog ref={dialog} onClose={() => setOnboard(false)} aria-labelledby="welcome-title" className="welcome-dialog">
      <div className="flex items-start justify-between gap-4"><span className="brand-mark"><Icon name="shield" size={26}/></span><button className="icon-button" onClick={() => setOnboard(false)} aria-label="Close welcome guide"><Icon name="close"/></button></div>
      <p className="eyebrow mt-6">QUICK GUIDE · {onboardStep + 1} OF 3</p>
      <h2 id="welcome-title" className="my-2">{['Welcome to ScamShield', 'Check before you trust', 'Know where to get help'][onboardStep]}</h2>
      <p className="muted">{['A simple safety toolkit for online and UPI fraud in India. Start by checking a suspicious message or learning to spot common scams.', 'Paste a message or link, or choose a screenshot. ScamShield checks for common warning signs but can’t verify that a sender or link is safe.', 'If you’ve lost money, call 1930 right away. You’ll find a checklist and the official reporting link under “I’ve been scammed”.'][onboardStep]}</p>
      <div className="mt-6 flex flex-wrap justify-between gap-2"><button className="outline-button" onClick={() => onboardStep ? setOnboardStep(onboardStep - 1) : setOnboard(false)}>{onboardStep ? 'Back' : 'Skip guide'}</button><button className="primary-button" onClick={() => onboardStep === 2 ? setOnboard(false) : setOnboardStep(onboardStep + 1)}>{onboardStep === 2 ? 'Go to dashboard' : 'Next'}<Icon name="arrow" size={18}/></button></div>
    </dialog>
  </div>
}
