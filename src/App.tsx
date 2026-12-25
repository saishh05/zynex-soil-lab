import { useRef, useState, type FormEvent, type ReactNode } from 'react'

const symbols: Record<string, ReactNode> = {
  sprout: <><path d="M12 22v-9m0 4C4 17 3 12 3 8c5 0 9 2 9 9Zm0-3c0-6 3-9 9-10 0 6-3 10-9 10Z"/><path d="M8 22h8"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  diagonal: <path d="M6 18 18 6M8 6h10v10"/>,
  down: <path d="m6 9 6 6 6-6"/>,
  earth: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15"/></>,
  users: <><circle cx="9" cy="8" r="3"/><path d="M3 21v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m2-16a3 3 0 0 1 0 6m1 4a4 4 0 0 1 3 4v2"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
  repeat: <><path d="M4 10V7a3 3 0 0 1 3-3h12m-4-3 4 3-4 4M20 14v3a3 3 0 0 1-3 3H5m4-4-4 4 4 3"/></>,
  drop: <path d="M12 2c3 5 7 9 7 13a7 7 0 0 1-14 0c0-4 4-8 7-13Z"/>,
  sensor: <><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 9h6v6H9zM9 3v3m6-3v3m-6 12v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/></>,
  chart: <><path d="M3 3v18h18M7 15l5-5 4 3 5-6"/></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
  pulse: <path d="M2 12h5l3-7 4 14 3-7h5"/>,
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg className="shrink-0" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{symbols[name]}</svg>
}

const nav = [['soil-check', 'Soil Check'], ['solution', 'How It Works'], ['problem', 'Soil Fertility'], ['research', 'Research']]
const wrap = 'mx-auto w-full max-w-[1330px] px-5 sm:px-9 lg:px-14'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-forest px-5 py-2.5 font-bold text-white hover:bg-[#325643]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-[#a9b2a3] px-5 py-2.5 font-bold text-forest hover:bg-lichen'
const muted = 'text-muted-earth leading-relaxed'

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`flex items-center gap-2.5 text-sm font-bold tracking-[.14em] uppercase ${light ? 'text-[#dbe8cc]' : 'text-clay'}`}><span className="h-px w-6 shrink-0 bg-current" aria-hidden="true"/>{children}</p>
}

function Brand() {
  return <a href="#top" className="inline-flex min-h-12 shrink-0 items-center gap-3 text-forest" aria-label="Zynex Soil Lab home">
    <span className="grid size-10 place-items-center rounded-xl bg-forest text-[#edf3de]"><Icon name="sprout" size={23}/></span>
    <span className="grid leading-none"><span className="font-editorial text-[23px] font-bold tracking-tight">Zynex<span className="text-clay">.</span></span><span className="mt-1 text-xs font-bold tracking-[.17em]">SOIL LAB</span></span>
  </a>
}

const facts = [
  { icon: 'earth', value: '33%', label: 'of the world’s soils are degraded', source: 'FAO · Global soil assessment' },
  { icon: 'map', value: '≈30%', label: 'of India’s land shows degradation', source: 'ISRO · 2018–19 assessment' },
  { icon: 'sprout', value: '1 goal', label: 'Healthier soil for smallholder farms', source: 'Team Zynex · Design challenge' },
]

const causes = [
  { icon: 'repeat', title: 'Repeated cropping', detail: 'Growing the same crop season after season can deplete the same nutrients, especially when they are not replenished.' },
  { icon: 'layers', title: 'Loss of organic matter', detail: 'Erosion and bare fields can strip away productive topsoil, reducing its ability to hold water and nutrients.' },
  { icon: 'drop', title: 'Unbalanced inputs', detail: 'Applying fertilizer without knowing what the soil needs can miss deficiencies, waste money, and increase runoff.' },
]

const workflow = [
  { icon: 'sensor', title: 'Measure in the field', detail: 'The proposed ESP32 kit sends real-time pH, moisture, and temperature readings to the app. Experimental NPK readings need lab validation.' },
  { icon: 'chart', title: 'Confirm what the crop needs', detail: 'The app flags readings to double-check and combines lab-verified nutrient ratings with the crop’s needs before suggesting inputs.' },
  { icon: 'sprout', title: 'Recommend organic nutrients', detail: 'Identify organic nutrient sources and crop-compatible biofertilizers that could help restore fertility. Confirm application rates using a verified soil test, crop needs, and product analysis.' },
]

const fields = [
  { name: 'Depleted field', ph: '5.4', moisture: '18%', temp: '29°C', npk: ['Low', 'Moderate', 'Low'], state: 'Needs attention', action: 'Confirm the low pH and possible nutrient deficits with a lab test. Ask a local adviser about amendments and consider a soil cover plan to help retain moisture.' },
  { name: 'Recovering field', ph: '6.2', moisture: '26%', temp: '26°C', npk: ['Moderate', 'Moderate', 'Low'], state: 'Keep monitoring', action: 'Check the possible potassium deficit before changing inputs. Keep the soil covered and repeat sampling at the same locations to track change.' },
  { name: 'Balanced field', ph: '6.7', moisture: '32%', temp: '24°C', npk: ['Adequate', 'Adequate', 'Adequate'], state: 'Stable in this example', action: 'Maintain crop rotation and organic matter inputs. Recheck after harvest, and confirm nutrient needs before applying fertilizer.' },
]

const sources = [
  { title: 'Status of the World’s Soil Resources', publisher: 'Food and Agriculture Organization', url: 'https://www.fao.org/global-soil-partnership/scientific-and-technical-support/itps/status-of-the-worlds-soil-resources/en/' },
  { title: 'Soil Degradation in India', publisher: 'Drishti IAS · Summary of ISRO atlas findings', url: 'https://www.drishtiias.com/daily-updates/daily-news-analysis/soil-degradation-in-india' },
]

function SectionTitle({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="max-w-[660px]"><Eyebrow>{label}</Eyebrow><h2 className="mt-3 font-editorial text-[clamp(2rem,4.4vw,3.45rem)] leading-[1.11] font-semibold text-forest">{title}</h2>{description && <p className={`mt-4 text-base ${muted}`}>{description}</p>}</div>
}

type Mode = 'manual' | 'sample' | 'organic'
const nutrients = ['Nitrogen', 'Phosphorus', 'Potassium']
const ratings = {
  Nitrogen: { range: [280, 560], low: 'Can slow leafy growth and yellow older leaves.', good: 'Supports healthy leaf growth and chlorophyll production.', high: 'Can promote excessive leafy growth and increase nitrate losses.' },
  Phosphorus: { range: [11, 22], low: 'Can limit early root growth and delay maturity.', good: 'Supports root development, flowering, and seed formation.', high: 'Can increase runoff risks and interfere with uptake of some micronutrients.' },
  Potassium: { range: [110, 280], low: 'Can cause scorched leaf edges and weaken tolerance to drought.', good: 'Helps plants regulate water and improves stem strength.', high: 'Can interfere with magnesium and calcium uptake.' },
} as const
type Nutrient = keyof typeof ratings
type Rating = 'unknown' | 'low' | 'good' | 'high'
const emptyRatings: Record<Nutrient, Rating> = { Nitrogen: 'unknown', Phosphorus: 'unknown', Potassium: 'unknown' }
const ratingLabels = { unknown: 'Not tested', low: 'Low', good: 'Good', high: 'High' }
const inputClass = 'min-h-11 w-full min-w-0 rounded-lg border border-[#a9b2a3] bg-white px-3 py-2 text-forest'

type ReadingCheck = { name: string; status: string; points: 0 | 5 | 10 | null }
const scoreColors = {
  green: { label: 'Good', panel: 'border-[#a5c5ab] bg-[#e8f4e9] text-[#205331]', bar: 'bg-[#337448]' },
  orange: { label: 'Review needed', panel: 'border-[#deba8a] bg-[#fff2df] text-[#7a410c]', bar: 'bg-[#b85c14]' },
  red: { label: 'Needs attention', panel: 'border-[#deb2ae] bg-[#faeae8] text-[#842d26]', bar: 'bg-[#a63c34]' },
  neutral: { label: 'Not checked', panel: 'border-line bg-paper text-muted-earth', bar: 'bg-line' },
}

function ReadingScore({ checks, heading }: { checks: ReadingCheck[]; heading: { current: HTMLHeadingElement | null } }) {
  const checked = checks.filter(check => check.points !== null)
  const score = Math.round(checked.reduce((sum, check) => sum + (check.points ?? 0), 0) / checked.length)
  const tone = score >= 9 ? 'green' : score >= 5 ? 'orange' : 'red'
  const style = scoreColors[tone]
  return <section aria-labelledby="reading-score" className="mt-5 rounded-xl border border-line bg-white p-4 sm:p-5">
    <h3 id="reading-score" ref={heading} tabIndex={-1} className="scroll-mt-28 text-lg font-bold">Soil reading score</h3>
    <div className={`mt-3 rounded-xl border p-4 ${style.panel}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="font-editorial text-4xl font-semibold leading-none">{score}<span className="ml-1 text-xl">/10</span></p>
        <p className="font-bold">{style.label}</p>
      </div>
      <div className="mt-4 grid grid-cols-10 gap-1" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <span key={i} className={`h-2 rounded-full ${i < score ? style.bar : 'bg-white/85'}`}/>)}</div>
      <p className="mt-3 text-sm">{checked.length} of {checks.length} readings checked{checked.length < checks.length ? ' · Partial result' : ''}</p>
    </div>
    <dl className="mt-3 grid gap-2 sm:grid-cols-2">{checks.map(check => {
      const itemTone = check.points === 10 ? 'green' : check.points === 5 ? 'orange' : check.points === 0 ? 'red' : 'neutral'
      return <div key={check.name} className={`rounded-lg border px-3 py-2 ${scoreColors[itemTone].panel}`}><dt className="font-bold">{check.name}</dt><dd className="text-sm">{check.status}{check.points !== null && <> · {check.points}/10</>}</dd></div>
    })}</dl>
    <p className="mt-3 text-sm leading-relaxed text-muted-earth">Green: 9–10 · Orange: 5–8 · Red: 0–4. The overall score averages checked readings only. It’s a quick screening result, not a lab-grade soil health rating or a crop-specific target.</p>
  </section>
}

function SoilCheck({ mode, setMode }: { mode: Mode; setMode: (mode: Mode) => void }) {
  const [selected, setSelected] = useState(0)
  const [reading, setReading] = useState(0)
  const [crop, setCrop] = useState('legume')
  const [manualCrop, setManualCrop] = useState('legume')
  const [manualRatings, setManualRatings] = useState(emptyRatings)
  const [plan, setPlan] = useState<{ ph: number; checks: ReadingCheck[]; groups: { title: string; steps: string[] }[]; low: string[]; untested: string[] } | null>(null)
  const [source, setSource] = useState('sample')
  const [done, setDone] = useState<string[]>([])
  const result = useRef<HTMLHeadingElement>(null)
  const field = fields[selected]
  const moisture = `${Number.parseInt(field.moisture, 10) + [0, 2, 1, -1][reading % 4]}%`
  const temperature = `${Number.parseInt(field.temp, 10) + [0, 0, 1, 0][reading % 4]}°C`
  const usingReport = mode === 'organic' && source === 'report' && plan !== null
  const lowNutrients = usingReport ? plan.low : nutrients.filter((_, i) => field.npk[i] === 'Low')
  const inputGuidance = (cropType: string): Record<string, string> => ({
    Nitrogen: cropType === 'legume'
      ? 'Ask about a Rhizobium biofertilizer matched to your legume. If the crop still needs added nitrogen, discuss a tested organic source with your adviser.'
      : 'Ask about an organic nitrogen source such as analyzed feather meal. Check how quickly it releases nitrogen relative to the crop’s needs.',
    Phosphorus: 'Ask whether a source such as bone meal is suitable for your soil pH and local growing standards. Avoid adding phosphorus where lab levels are already sufficient.',
    Potassium: 'Ask about an approved potassium source for your growing system, such as sulfate of potash approved for organic use where permitted.',
  })
  function assess(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const ph = Number(data.get('ph'))
    const names = Object.keys(ratings) as Nutrient[]
    const low = names.filter(name => manualRatings[name] === 'low')
    const high = names.filter(name => manualRatings[name] === 'high')
    const untested = names.filter(name => manualRatings[name] === 'unknown')
    const moistureCondition = data.get('condition')
    const phInRange = ph >= 5.5 && ph <= 7.5
    const checks: ReadingCheck[] = [
      { name: 'Soil pH', status: phInRange ? `${ph} · In screening range` : `${ph} · ${ph < 5.5 ? 'Low pH' : 'High pH'}`, points: phInRange ? 10 : 5 },
      ...names.map((name): ReadingCheck => {
        const rating = manualRatings[name]
        return { name, status: ratingLabels[rating], points: rating === 'good' ? 10 : rating === 'unknown' ? null : 0 }
      }),
      { name: 'Root-zone moisture', status: moistureCondition === 'dry' ? 'Dry' : moistureCondition === 'wet' ? 'Wet or waterlogged' : moistureCondition === 'moist' ? 'Moist' : 'Not checked', points: moistureCondition === 'moist' ? 10 : moistureCondition === 'dry' ? 5 : moistureCondition === 'wet' ? 0 : null },
    ]
    const groups = [
      { title: 'Compost and manure', steps: [
        'Check the soil organic-matter result. If it is low, discuss mature compost, properly composted manure, or a cover crop. Avoid fresh manure around food crops.',
        high.includes('Phosphorus')
          ? 'With high phosphorus, avoid adding manure or phosphorus-rich compost without advice. Consider cover crops or low-phosphorus mulches for soil cover.'
          : 'Check the compost or manure analysis and count its nutrients toward your crop’s needs before adding any other fertilizer.',
      ] },
      { title: 'Fertilizers and pH amendments', steps: [
        ph < 5.5 ? 'Ask the lab for a lime requirement if your crop needs a higher pH. Don’t set the lime rate from pH alone.'
          : ph > 7.5 ? 'Ask the lab to investigate the high pH before using sulfur or another amendment. Check for salinity or sodicity if drainage or crop growth is poor.'
          : 'Compare this pH with your crop’s target range. Don’t add lime or sulfur unless your soil report recommends it.',
        ...low.map(name => `${name} is low. ${inputGuidance(manualCrop)[name]} If you prefer a mineral fertilizer, ask your adviser for a targeted source and rate rather than adding a blanket NPK blend.`),
        ...(high.length ? [`Avoid fertilizer that adds more ${high.join(', ').toLowerCase()} unless your local adviser identifies a crop-specific need.`] : []),
        ...(untested.length ? [`Get lab ratings for ${untested.join(', ').toLowerCase()} before treating a suspected deficiency.`] : []),
        ...(!low.length && !untested.length ? ['No low NPK ratings were entered. Review crop requirements before adding any fertilizer.'] : []),
      ] },
      { title: 'Watering and drainage', steps: [
        moistureCondition === 'dry' ? 'Confirm dryness at the crop’s root depth. If irrigation is needed, apply water slowly enough to soak in without runoff.'
          : moistureCondition === 'wet' ? 'Pause irrigation and check drainage. Resume only when root-zone moisture and the crop’s needs call for it.'
          : moistureCondition === 'moist' ? 'Recheck root-zone moisture before watering again. If the root zone is still moist enough for the crop, skip irrigation.'
          : 'Check moisture at root depth in several spots before deciding whether to irrigate. NPK and pH readings don’t tell you how much to water.',
        'Check the rain forecast, soil texture, and crop stage before watering. After irrigation, check that water reached the roots without pooling or running off.',
      ] },
      { title: 'Follow-up', steps: ['Record sampling locations, inputs, and watering dates. Retest the same areas at a comparable time and depth after harvest or as advised by your lab.'] },
    ]
    setPlan({ ph, checks, groups, low, untested })
    setDone([])
    requestAnimationFrame(() => result.current?.focus())
  }
  return <section id="soil-check" tabIndex={-1} className="scroll-mt-24 bg-forest text-white focus-visible:outline-[#dbe8cc] focus-visible:outline-offset-[-5px]">
    <div className={`${wrap} grid gap-8 py-12 sm:py-16 lg:grid-cols-[.73fr_1.27fr] lg:items-start lg:gap-12`}>
      <div><Eyebrow light>Mobile app preview</Eyebrow><h2 className="mt-3 font-editorial text-[clamp(2rem,4.4vw,3.45rem)] leading-[1.12] font-semibold">From field readings to soil care.</h2><p className="mt-5 max-w-md leading-relaxed text-[#e0eadc]">Simulate a sensor update, switch crops, and see which inputs may be worth discussing. If you have a lab report, enter your own readings to build a checklist.</p><p className="mt-5 max-w-md border-l border-[#a9c2a1] pl-4 text-sm leading-relaxed text-[#e0eadc]">This prototype isn’t connected to hardware and doesn’t prescribe doses. Readings and checklist progress reset on refresh.</p></div>
      <div className="min-w-0 rounded-2xl bg-paper p-4 text-forest sm:p-6">
        <div role="group" aria-label="Soil app views" className="mb-5 flex flex-wrap gap-2 rounded-xl bg-lichen p-1.5">
          {([['sample', 'Sample fields'], ['manual', 'Enter my readings'], ['organic', 'Organic nutrients']] as const).map(([key, label]) => <button key={key} type="button" aria-pressed={mode === key} onClick={() => setMode(key)} className={`min-h-11 flex-1 rounded-lg px-3 py-2 font-bold ${mode === key ? 'bg-forest text-white' : 'hover:bg-white'}`}>{label}</button>)}
        </div>
        <div hidden={mode !== 'manual'}>
          <form onSubmit={assess} onChange={() => { setPlan(null); setDone([]) }} onReset={() => { setPlan(null); setDone([]); setManualRatings(emptyRatings); setManualCrop('legume') }} className="grid gap-4">
            <label className="grid gap-1.5 font-semibold">Soil pH <input name="ph" className={inputClass} type="number" min="0" max="14" step="0.01" inputMode="decimal" placeholder="Example: 6.2" required aria-describedby="ph-hint"/><span id="ph-hint" className="text-sm font-normal text-muted-earth">Enter a measured value from 0 to 14.</span></label>
            <fieldset className="min-w-0"><legend className="mb-2 font-bold">Nutrient ratings <span className="font-normal text-muted-earth">(optional)</span></legend>
              <p id="npk-range-hint" className="mb-3 text-sm text-muted-earth">Ranges are illustrative examples for lab-measured available N, P and K in kg/ha. Use your lab’s rating if it differs. Don’t compare these ranges to raw sensor values, ppm, P₂O₅, or K₂O.</p>
              <div className="grid gap-3 sm:grid-cols-3">{(Object.keys(ratings) as Nutrient[]).map(name => {
                const info = ratings[name]
                const rating = manualRatings[name]
                const [start, end] = info.range
                return <div key={name} className="min-w-0 rounded-lg border border-line bg-white p-2.5">
                  <label className="grid gap-1.5 font-semibold">{name}<select className={inputClass} value={rating} aria-describedby="npk-range-hint" onChange={e => setManualRatings({ ...manualRatings, [name]: e.target.value as Rating })}>
                    <option value="unknown">Not tested</option><option value="low">Low (0–&lt;{start})</option><option value="good">Good ({start}–{end})</option><option value="high">High (&gt;{end})</option>
                  </select></label>
                  <div className="mt-2 space-y-1 text-sm text-muted-earth" aria-live="polite">{rating === 'unknown' ? <><p><strong>Low:</strong> {info.low}</p><p><strong>Good:</strong> {info.good}</p></> : <p><strong>{ratingLabels[rating]}:</strong> {info[rating]}</p>}</div>
                </div>
              })}</div>
            </fieldset>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1.5 font-semibold">Crop type<select className={inputClass} value={manualCrop} onChange={e => setManualCrop(e.target.value)}><option value="legume">Legume (e.g. chickpea)</option><option value="cereal">Cereal (e.g. maize)</option><option value="other">Other or not sure</option></select></label>
              <label className="grid gap-1.5 font-semibold">Root-zone moisture<select name="condition" className={inputClass}><option value="unknown">Not checked</option><option value="dry">Dry</option><option value="moist">Moist</option><option value="wet">Wet or waterlogged</option></select></label>
            </div>
            <div className="flex flex-wrap gap-3"><button className={primary}>Build action plan <Icon name="arrow" size={17}/></button><button type="reset" className={secondary}>Clear</button></div>
          </form>
          {plan && <>
          <ReadingScore checks={plan.checks} heading={result}/>
          <div className="mt-5 rounded-xl border border-line bg-lichen p-4">
            <h3 className="text-lg font-bold">Action plan for pH {plan.ph}</h3>
            <p role="status" className="mt-1 text-sm text-muted-earth">{done.length} of {plan.groups.reduce((count, group) => count + group.steps.length, 0)} steps completed</p>
            <div className="mt-3 space-y-3">{plan.groups.map(group => <div key={group.title} className="rounded-lg border border-line bg-white p-3"><h4 className="font-bold">{group.title}</h4><ul className="mt-1 divide-y divide-line">{group.steps.map(step => <li key={step}><label className="flex min-h-11 cursor-pointer items-start gap-3 py-2"><input className="mt-1 size-5 shrink-0 accent-forest" type="checkbox" checked={done.includes(step)} onChange={e => setDone(e.target.checked ? [...done, step] : done.filter(item => item !== step))}/><span>{step}</span></label></li>)}</ul></div>)}</div>
            <button type="button" className={`${secondary} mt-3`} onClick={() => { setCrop(manualCrop); setSource('report'); setMode('organic'); requestAnimationFrame(() => document.getElementById('organic-title')?.focus()) }}>See organic nutrient options <Icon name="arrow" size={17}/></button>
          </div></>}
        </div>
        <div hidden={mode === 'manual'}>
        <div className="flex flex-wrap items-center justify-between gap-3"><h3 id="organic-title" tabIndex={-1} className="flex scroll-mt-28 items-center gap-2 text-lg font-bold"><Icon name={mode === 'sample' ? 'pulse' : 'sprout'}/> {mode === 'sample' ? 'Sensor dashboard' : 'Organic nutrient recommendations'}</h3><span className="rounded-full bg-lichen px-3 py-1 text-xs font-bold">{usingReport ? 'YOUR LAB RATINGS' : 'SIMULATED DATA'}</span></div>
        {mode === 'organic' && plan && <label className="mt-4 grid max-w-xs gap-1.5 font-semibold">Recommendation source<select className={inputClass} value={source} onChange={e => setSource(e.target.value)}><option value="sample">Sample field</option><option value="report">My lab ratings</option></select></label>}
        {!usingReport && <div role="group" aria-label="Sample field" className="my-4 flex flex-wrap gap-2">
          {fields.map((item, i) => <button key={item.name} aria-pressed={i === selected} onClick={() => { if (i !== selected) { setSelected(i); setReading(0) } }} className={`min-h-11 rounded-lg border px-3 py-2 font-bold ${i === selected ? 'border-forest bg-forest text-white' : 'border-[#a9b2a3] hover:bg-lichen'}`}>{item.name}</button>)}
        </div>}
        {mode === 'sample' && <>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><button type="button" className={secondary} onClick={() => setReading(n => n + 1)}><Icon name="repeat" size={17}/> Simulate a reading</button><p role="status" className="text-sm text-muted-earth">Simulated reading {reading + 1}</p></div>
        <div aria-live="polite">
          <p className="mb-3 font-bold">{field.state}</p>
          <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3">{[['pH', field.ph], ['Moisture', moisture], ['Temperature', temperature], ['Nitrogen', field.npk[0]], ['Phosphorus', field.npk[1]], ['Potassium', field.npk[2]]].map(([label, value]) => <div key={label} className="min-w-0 rounded-lg border border-line bg-white p-3"><dt className="text-muted-earth">{label}</dt><dd className="text-lg font-bold">{value}</dd></div>)}</dl>
        </div>
        <p className="mt-2 text-sm text-muted-earth">Nutrient ratings are sample lab results and don’t change with each sensor reading.</p>
        <p className="mt-3 leading-relaxed">{field.action}</p>
        <button type="button" className={`${secondary} mt-3`} onClick={() => { setSource('sample'); setMode('organic'); requestAnimationFrame(() => document.getElementById('organic-title')?.focus()) }}>View organic nutrient recommendations <Icon name="arrow" size={17}/></button>
        </>}
        {mode === 'organic' && <div className="mt-4 rounded-lg bg-lichen p-4">
          <label className="grid max-w-xs gap-1.5 font-semibold">Crop type<select className={inputClass} value={crop} onChange={e => setCrop(e.target.value)}><option value="legume">Legume (e.g. chickpea)</option><option value="cereal">Cereal (e.g. maize)</option><option value="other">Other or not sure</option></select></label>
          <div aria-live="polite" className="mt-4">
            {lowNutrients.length ? <ul className="grid gap-3">{lowNutrients.map(name => <li key={name} className="rounded-lg border border-line bg-white p-3"><strong>{name} · Low</strong><p className="mt-1 leading-relaxed">{inputGuidance(crop)[name]}</p></li>)}</ul> : <p className="leading-relaxed">{usingReport && plan.untested.length ? 'No low ratings were entered. Test the missing nutrients before choosing an input.' : 'No low nutrient ratings are shown. Don’t add a targeted input based on these ratings alone.'}</p>}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-earth">These are options to discuss, not dosing instructions. Confirm the nutrient need and application rate with a local adviser using a verified soil test and product analysis.</p>
        </div>}
        </div>
      </div>
    </div>
  </section>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  const [mode, setMode] = useState<Mode>('sample')
  return <div id="top" className="min-h-screen bg-paper font-field text-[15px] text-forest [&_:focus-visible]:outline-clay">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 focus:bg-paper focus:p-3">Skip to content</a>
    <header className="sticky top-0 z-20 border-b border-line bg-paper">
      <div className={`${wrap} flex min-h-[74px] items-center justify-between gap-4`}>
        <Brand/>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">{nav.map(([id, label]) => <a key={id} className="inline-flex min-h-11 items-center whitespace-nowrap font-semibold hover:text-clay" href={`#${id}`}>{label}</a>)}</nav>
        <a href="#soil-check" onClick={() => setMode('manual')} className={`${primary} hidden min-h-11 lg:inline-flex`}>Start a Soil Check <Icon name="diagonal" size={16}/></a>
        <button type="button" className="grid size-11 place-items-center rounded-lg border border-line lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)} onKeyDown={e => { if (e.key === 'Escape') setMenu(false) }}><Icon name={menu ? 'close' : 'menu'}/></button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" className={`${menu ? 'grid' : 'hidden'} gap-1 border-t border-line px-5 py-3 lg:hidden`} onKeyDown={e => { if (e.key === 'Escape') { setMenu(false); e.currentTarget.previousElementSibling?.querySelector('button')?.focus() } }}>{nav.map(([id, label]) => <a key={id} onClick={() => { setMenu(false); requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true })) }} className="flex min-h-11 items-center rounded-md px-3 font-semibold hover:bg-lichen" href={`#${id}`}>{label}</a>)}</nav>
    </header>
    <main id="main" tabIndex={-1} className="scroll-mt-24">
      <section aria-labelledby="hero-title" className={`${wrap} relative isolate grid items-center gap-9 pt-10 pb-9 md:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-13 lg:pb-11`}>
        <div>
          <Eyebrow>IoT sensors + mobile app <span aria-hidden="true">/</span> Team Zynex</Eyebrow>
          <h1 id="hero-title" className="mt-5 font-editorial text-[clamp(2.9rem,5.65vw,5.35rem)] leading-[1.02] font-semibold tracking-[-.055em]">Smart soil kit.<br/><em className="font-medium text-moss">Better nutrient<br className="hidden lg:block"/> decisions.</em></h1>
          <p className={`mt-6 max-w-[490px] text-base sm:text-[17px] ${muted}`}>Zynex pairs real-time field monitoring with a mobile app that uses verified soil tests and crop needs to guide organic amendments and biofertilizer choices.</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href="#soil-check" onClick={() => setMode('sample')} className={primary}>Try the app demo <Icon name="arrow" size={18}/></a><a href="#soil-check" onClick={() => setMode('manual')} className={secondary}>Enter a soil test <Icon name="down" size={16}/></a></div>
        </div>
        <figure className="relative isolate min-h-[265px] overflow-hidden rounded-2xl bg-[#344d39] md:h-[370px] lg:h-[410px]">
          {imageFailed ? <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 px-5 pb-12 text-center text-white"><Icon name="sprout" size={72}/>Field photograph unavailable</div> : <img src={`${import.meta.env.BASE_URL}soil-hero.webp`} alt="Farmer’s hands holding a young green seedling in dark soil" className="absolute inset-0 h-full w-full object-cover object-[62%_center]" onError={() => setImageFailed(true)} fetchPriority="high"/>}
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap justify-between gap-x-5 gap-y-1 border-t border-white/25 bg-[#1b3025] px-5 py-3 text-[#edf3e8] sm:px-6"><span className="font-bold">FIG. 01 <span className="mx-1.5" aria-hidden="true">/</span> Living soil</span><span>Illustrative field photograph</span></figcaption>
        </figure>
      </section>
      <SoilCheck mode={mode} setMode={setMode}/>
      <div className={`${wrap} pt-12`}>
        <dl className="grid overflow-hidden rounded-2xl border border-[#d8dfcf] bg-lichen md:grid-cols-3">
          {facts.map(fact => <div key={fact.value} className="flex items-start gap-4 border-b border-[#d1dac7] px-5 py-5 last:border-0 md:border-r md:border-b-0 xl:px-7"><span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#c8d4bf] bg-[#f1f4eb]"><Icon name={fact.icon} size={19}/></span><div><dt className="text-sm font-semibold"><span className="mb-1 block font-editorial text-[32px] leading-none font-semibold">{fact.value}</span>{fact.label}</dt><dd className="mt-1 text-sm text-muted-earth">{fact.source}</dd></div></div>)}
        </dl>
      </div>
      <section id="problem" tabIndex={-1} className={`${wrap} scroll-mt-24 py-13 sm:py-17`}>
        <SectionTitle label="01 / The problem" title="What’s happening beneath our feet?" description="Fertility can decline over repeated growing seasons, making it harder for smallholder farmers to sustain yields without spending more on inputs."/>
        <div className="mt-7 grid gap-4 md:grid-cols-3">{causes.map(item => <article key={item.title} className="rounded-xl border border-line bg-white p-5"><span className="grid size-10 place-items-center rounded-lg bg-lichen"><Icon name={item.icon}/></span><h3 className="mt-4 text-lg font-bold">{item.title}</h3><p className={`mt-2 ${muted}`}>{item.detail}</p></article>)}</div>
        <p className="mt-5 rounded-xl border-l-4 border-clay bg-[#f1eae0] p-5 leading-relaxed"><strong>What already helps:</strong> Soil testing, compost and manure, balanced fertilization, and crop rotation with green manures. Cost, time, and limited access to guidance can make these practices harder to adopt.</p>
      </section>
      <section id="solution" tabIndex={-1} className="scroll-mt-24 border-y border-line bg-[#f0f0e6]">
        <div className={`${wrap} py-13 sm:py-17`}><SectionTitle label="02 / Our solution" title="A smart soil-health kit and biofertilizer system" description="The proposed kit uses IoT sensors to monitor soil conditions in real time. The mobile app uses verified soil tests and crop needs to recommend organic nutrient sources that can help restore fertility."/>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">{workflow.map((item, i) => <li key={item.title} className="rounded-xl border border-line bg-paper p-5"><div className="flex items-center justify-between text-clay"><Icon name={item.icon} size={24}/><span className="font-bold">0{i + 1}</span></div><h3 className="mt-5 text-lg font-bold">{item.title}</h3><p className={`mt-2 ${muted}`}>{item.detail}</p></li>)}</ol>
          <p className={`mt-5 ${muted}`}><strong className="text-forest">What we’d test first:</strong> Sensor drift and differences across fields. Calibrate at multiple points against lab results, then test simple mobile alerts and work with local suppliers to handle biofertilizer storage and shelf life.</p>
          <a href="#soil-check" onClick={() => setMode('organic')} className={`${primary} mt-5`}>Explore organic nutrient recommendations <Icon name="arrow" size={17}/></a>
        </div>
      </section>
      <section id="impact" tabIndex={-1} className={`${wrap} scroll-mt-24 py-13 sm:py-17`}>
        <SectionTitle label="03 / Potential impact" title="How we’d know if it works" description="A field pilot would compare the kit with current practice over a growing season. These are proposed measures, not reported results."/>
        <div className="mt-7 grid gap-4 md:grid-cols-3">{[
          ['users', 'For farmers', 'Measure whether farmers can interpret a reading and decide on a next step more quickly.'],
          ['chart', 'For farm budgets', 'Compare input spending and harvest value with fields managed as usual.'],
          ['earth', 'For the land', 'Repeat lab tests for soil organic matter over multiple seasons and track where unnecessary inputs were avoided.'],
        ].map(([icon, title, detail]) => <article className="border-t border-line pt-4" key={title}><Icon name={icon}/><h3 className="mt-3 text-lg font-bold">{title}</h3><p className={`mt-2 ${muted}`}>{detail}</p></article>)}</div>
      </section>
      <section id="research" tabIndex={-1} className="scroll-mt-24 border-t border-line bg-[#f0f0e6]">
        <div className={`${wrap} grid gap-6 py-13 md:grid-cols-2`}><SectionTitle label="04 / Research" title="Project references" description="The figures describe broad soil or land degradation, not fertility loss alone."/><ul>{sources.map(source => <li className="border-b border-line last:border-b-0" key={source.title}><a className="flex min-h-16 items-center justify-between gap-3 py-3 hover:text-clay hover:underline" href={source.url} target="_blank" rel="noreferrer"><span><strong>{source.title}</strong><span className="mt-1 block text-muted-earth">{source.publisher}</span></span><Icon name="diagonal" size={18}/></a></li>)}</ul></div>
      </section>
    </main>
    <footer className="border-t border-line"><div className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-6`}><Brand/><p className="text-muted-earth">Team Zynex · Vidyavardhaka College of Engineering</p><a className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-clay" href="#top">Back to top <Icon name="diagonal" size={16}/></a></div></footer>
  </div>
}
