import CountUp from './CountUp'
import SplitHeading from './SplitHeading'
import useInView from './useInView'
import useScrollScrub from './useScrollScrub'

const PAID = 36
const UNPAID = 12

const Icon = ({ size = 28, children }) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' className='shrink-0'>
    {children}
  </svg>
)

const DocumentIcon = () => (
  <Icon>
    <path d='M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z'/>
    <path d='M14 3v5h5M9 13h6M9 17h4'/>
  </Icon>
)

const LinkIcon = ({ size }) => (
  <Icon size={size}>
    <g transform='rotate(-45 12 12)'>
      <path d='M9 7H6a5 5 0 0 0 0 10h3M15 7h3a5 5 0 0 1 0 10h-3M8 12h8'/>
    </g>
  </Icon>
)

const QrIcon = ({ size }) => (
  <Icon size={size}>
    <path d='M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM20 14v2M18 18h2v2M14 20h1'/>
  </Icon>
)

const VerifiedIcon = () => (
  <Icon>
    <path d='M12 2.5l2.4 1.8 3-.2 1 2.8 2.6 1.6-.8 2.9.8 2.9-2.6 1.6-1 2.8-3-.2L12 20.3l-2.4-1.8-3 .2-1-2.8L3 14.3l.8-2.9L3 8.5l2.6-1.6 1-2.8 3 .2z'/>
    <path d='M8.8 11.5l2.2 2.2 4.2-4.2'/>
  </Icon>
)

const panelLight = 'border-black/5 bg-[#FEFEFB] shadow-[0_8px_20px_rgba(20,40,30,0.06)]'

const CreatePanel = () => (
  <div className={`rounded-[20px] border px-4 py-3.5 ${panelLight}`}>
    <div className='flex h-[51px] items-center justify-between border-b border-black/10'>
      <span className='text-[#59605B]'>Title</span>
      <span className='font-bold tracking-tight'>GST 201 handout</span>
    </div>
    <div className='flex h-[51px] items-center justify-between'>
      <span className='text-[#59605B]'>Amount</span>
      <span className='font-bold tracking-tight'>₦3,500</span>
    </div>
  </div>
)

const SharePanel = () => (
  <div className={`rounded-[20px] border px-4 py-3.5 ${panelLight}`}>
    <div className='flex h-[51px] items-center justify-between border-b border-black/10'>
      <span className='flex items-center gap-2 text-[#59605B]'><LinkIcon size={20}/>Your payment link</span>
      <span className='rounded-lg bg-[#2B4034] px-3.5 py-1 text-sm font-semibold text-white'>Copy</span>
    </div>
    <div className='flex h-[51px] items-center justify-between'>
      <span className='flex items-center gap-2 text-[#59605B]'><QrIcon size={20}/>QR code</span>
      <span className='rounded-lg border border-black/5 bg-[#EFF1EC] px-3.5 py-1 text-sm font-semibold text-[#2B4034]'>Show</span>
    </div>
  </div>
)

const TrackPanel = ({ run }) => (
  <div className='rounded-[20px] border border-white/15 bg-[#2A3D33] px-4 pb-4 pt-2.5'>
    <div className='flex h-[41px] items-center justify-between border-b border-white/15'>
      <span className='flex items-center gap-3 text-[#C9D2CB]'><span className='h-2 w-2 rounded-full bg-[#DDF3A2]'/>Paid</span>
      <span className='text-xl font-bold tabular-nums text-[#DDF3A2]'><CountUp to={PAID} run={run}/></span>
    </div>
    <div className='flex h-[41px] items-center justify-between'>
      <span className='flex items-center gap-3 text-[#C9D2CB]'><span className='h-2 w-2 rounded-full bg-[#87958B]'/>Yet to pay</span>
      <span className='text-xl font-bold tabular-nums text-white'><CountUp to={UNPAID} run={run}/></span>
    </div>
    <div className='mt-3 h-1.5 overflow-hidden rounded-full bg-[#4B5D52]'>
      <div
        className='progress-bar h-full origin-left rounded-full bg-[#DDF3A2]'
        style={{ transform: `scaleX(${run ? PAID / (PAID + UNPAID) : 0})` }}
      />
    </div>
  </div>
)

const steps = [
  {
    number: '01',
    title: 'Create a collection.',
    text: 'Set your collection title, amount, deadline and recipient.',
    icon: DocumentIcon,
    panel: CreatePanel,
    card: 'border-black/10 bg-linear-to-br from-[#FAF9F5] to-[#EBEAE5] text-[#17211B]',
    badge: 'border-black/10 bg-[#FEFEFB] text-[#4A524C]',
    iconBox: 'border-black/5 bg-[#E6E6DD] text-[#3D453F]',
    body: 'text-[#59605B]',
  },
  {
    number: '02',
    title: 'Share one link.',
    text: 'Send your payment link or QR code to your group. Students can pay without creating a Dasch account.',
    icon: LinkIcon,
    panel: SharePanel,
    card: 'border-black/10 bg-linear-to-br from-[#F7F9F3] to-[#E2EADD] text-[#17211B]',
    badge: 'border-black/10 bg-[#FEFEFB] text-[#4A524C]',
    iconBox: 'border-black/5 bg-[#DCE7D7] text-[#2B4034]',
    body: 'text-[#59605B]',
  },
  {
    number: '03',
    title: 'Track confirmed payments.',
    text: 'See who has paid, who is yet to pay and how much has been collected. Payment status updates after provider confirmation.',
    icon: VerifiedIcon,
    panel: TrackPanel,
    card: 'border-white/10 bg-linear-to-br from-[#283D32] to-[#0F1914] to-70% text-white',
    badge: 'border-white/15 bg-[#2F4338] text-[#DDF3A2]',
    iconBox: 'border-transparent bg-[#DAEBAE] text-[#17211B]',
    body: 'text-[#C9D2CB]',
  },
]

const StepCard = ({ step, index }) => {
  const [ref, run] = useInView(0.25)
  const { number, title, text, icon: StepIcon, panel: Panel, card, badge, iconBox, body } = step
  const reveal = run ? 'fade-up' : 'opacity-0'
  const delay = index * 0.15

  return (
    // The observed element stays still so the animation can't affect when it starts
    <li ref={ref} className={step.number === '03' ? 'md:col-span-2 lg:col-span-1' : ''}>
      <div data-scrub className='h-full'>
      <div
        style={{ '--delay': `${delay}s` }}
        className={`${reveal} group flex h-full flex-col rounded-[32px] border p-6 transition-[translate,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 xl:p-[30px] ${card}`}
      >
        <div className='flex items-center justify-between'>
          <span className={`rounded-full border px-4 py-1 font-semibold tracking-wider ${badge}`}>{number}</span>
          <span className={`flex h-[62px] w-[62px] items-center justify-center rounded-[20px] border transition-[rotate,scale] duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none motion-reduce:transition-none ${iconBox}`}>
            <StepIcon/>
          </span>
        </div>

        <h3 className='mt-4 text-2xl font-bold tracking-[-0.04em] xl:text-[28px] xl:leading-9'>{title}</h3>
        <p className={`mb-7 mt-2 text-base leading-[27px] xl:text-lg xl:leading-[27px] ${body}`}>{text}</p>

        {/* preview */}
        <div aria-hidden='true' style={{ '--delay': `${delay + 0.3}s` }} className={`${reveal} mt-auto text-[15px] xl:text-lg`}>
          <Panel run={run}/>
        </div>
      </div>
      </div>
    </li>
  )
}

const Main = () => {
  // on desktop the cards rise at different speeds: the further right, the lower they start
  const stepsRef = useScrollScrub({ y: (i) => 50 + i * 70 }, { end: 'top 50%', media: '(min-width: 1024px)' })

  return (
  <>
  {/* container */}
  <section id='how-it-works' className='w-full overflow-hidden bg-[#F1E2D33B]'>
    <div className='mx-auto max-w-[1300px] px-5 py-20 md:px-8 lg:py-[120px] xl:px-5'>
      <SplitHeading className='text-balance max-w-[720px] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-none tracking-[-0.05em] text-black'>
          Three simple steps. No more payment confusion.
      </SplitHeading>

      {/* steps */}
      <ol ref={stepsRef} className='mt-10 grid gap-6 md:grid-cols-2 lg:mt-[70px] lg:grid-cols-3'>
        {steps.map((step, i) => <StepCard key={step.number} step={step} index={i}/>)}
      </ol>
      {/* end of steps */}
    </div>
  </section>
  {/* container */}
  </>
  )
}

export default Main
