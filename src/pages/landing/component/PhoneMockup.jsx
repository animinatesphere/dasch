import CountUp from './CountUp'
import useInView from './useInView'

const PAID = 36
const TOTAL = 48
const AMOUNT = 126000
const TARGET = 168000

const avatars = [
  { label: 'AO', color: 'bg-[#DCDCDC]' },
  { label: 'CN', color: 'bg-[#BDBDBD]' },
  { label: 'FB', color: 'bg-[#DCDCDC]' },
  { label: '+33', color: 'bg-[#EEEEEE]' },
]

const students = [
  { name: 'Adaeze Okafor', paid: true },
  { name: 'Femi Balogun', paid: false },
]

const Stat = ({ to, label, className }) => {
  const [ref, run] = useInView(0.5)

  return (
  <div ref={ref} className={`inter text-center md:text-left ${className}`}>
    <p className='text-[72px] font-bold leading-none tracking-[-0.06em] tabular-nums text-white md:text-[96px] lg:text-[136px]'>
      <span aria-hidden='true'><CountUp to={to} run={run}/></span>
      <span className='sr-only'>{to}</span>
    </p>
    <p className='mt-2 whitespace-nowrap text-base text-[#DEDCEC] lg:mt-4 lg:text-lg'>{label}</p>
  </div>
  )
}

const PhoneMockup = () => {
  // Start the ring, counter and rows once the phone is properly on screen
  const [phoneRef, run] = useInView(0.35)
  // The floating stops while the phone is off screen
  const [sectionRef, visible] = useInView(0, false)
  const reveal = run ? 'fade-up' : 'opacity-0'

  return (
    <section
      ref={sectionRef}
      className='grid w-full grid-cols-2 items-center gap-y-10 overflow-hidden pt-4 md:grid-cols-[1fr_auto_1fr] md:gap-x-5 lg:gap-x-12'
    >
      <Stat to={PAID} label='students have paid' className='md:justify-self-end inter font-bold' />

      {/* phone */}
      <div ref={phoneRef} className='fade-up order-last col-span-2 mx-auto w-full max-w-[385px] md:order-none md:col-span-1 md:w-[385px]' style={{ '--delay': '0.45s' }}>
        <div
          role='img'
          aria-label='Dasch app showing the GST 201 handout collection: ₦126,000 of ₦168,000 collected, 36 of 48 students paid'
          style={{ animationPlayState: visible ? 'running' : 'paused' }}
          className='phone-float inter relative -mb-4 rounded-t-[56px] border-[10px] border-b-0 border-[#2A2A2A] bg-[#FFFFFF] px-4 pb-14 pt-6 text-left text-black min-[375px]:px-6'
        >
          <div className='flex items-center justify-between'>
            <span className='text-base inter text-[#000000] font-bold'>Class collection</span>
            <span className='rounded-full inter bg-[#EEEEEE] px-2.5 py-1 text-sm font-semibold text-[#000000]'>Due Fri</span>
          </div>
          <p className='mt-3 text-[28px] inter text-[#000000] font-bold leading-9 tracking-[-0.05em]'>GST 201 handout</p>

          {/* progress ring */}
          <div className='relative mx-auto mt-3 aspect-square w-full max-w-[236px]'>
            <svg viewBox='0 0 236 236' fill='none' strokeWidth='17' className='h-full w-full -rotate-90'>
              <circle cx='118' cy='118' r='109.5' stroke='#E5E5E5'/>
              <circle
                cx='118'
                cy='118'
                r='109.5'
                stroke='#000000'
                pathLength='100'
                strokeDasharray='100 200'
                strokeDashoffset={run ? 100 - (AMOUNT / TARGET) * 100 : 100}
                className='progress-ring'
              />
            </svg>
            <div className='absolute inset-0 flex flex-col items-center justify-center'>
              <span className='text-[34px] font-bold leading-10 tracking-[-0.05em] inter text-[#000000] tabular-nums min-[375px]:text-[38px]'>
                ₦<CountUp to={AMOUNT} run={run}/>
              </span>
              <span className='text-base text-[#6B6B6B]'>of ₦{TARGET.toLocaleString('en-US')}</span>
            </div>
          </div>

          <div className='mt-4 flex items-center justify-between'>
            <span className='whitespace-nowrap text-sm font-semibold min-[375px]:text-base'>
              <CountUp to={PAID} run={run}/> of {TOTAL} paid
            </span>
            <div className='flex'>
              {avatars.map(({ label, color }, i) => (
                <span
                  key={label}
                  style={{ '--delay': `${0.5 + i * 0.1}s` }}
                  className={`${reveal} ${color} -ml-2.5 flex h-[38px] w-[38px] items-center justify-center rounded-full text-[13px] font-semibold first:ml-0`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className='mt-4'>
            {students.map(({ name, paid }, i) => (
              <div
                key={name}
                style={{ '--delay': `${0.9 + i * 0.15}s` }}
                className={`${reveal} flex h-[51px] items-center justify-between border-b border-[#E5E5E5]`}
              >
                <span className='text-base'>{name}</span>
                <span className={`rounded-full px-2.5 py-1 text-sm font-semibold ${paid ? 'bg-black text-white' : 'bg-[#EEEEEE]'}`}>
                  {paid ? 'Paid' : 'Not yet'}
                </span>
              </div>
            ))}
          </div>

          <div style={{ '--delay': '1.2s' }} className={`${reveal} mt-[18px] flex h-[54px] items-center justify-center rounded-full bg-black font-semibold text-white`}>
            Share payment link
          </div>
          <div style={{ '--delay': '1.3s' }} className={`${reveal} mt-3.5 flex h-[54px] items-center justify-center rounded-full bg-[#EEEEEE] font-semibold`}>
            Send reminder
          </div>
        </div>
      </div>
      {/* end of phone */}

      <Stat to={TOTAL - PAID} label='yet to pay' className='md:justify-self-start'/>
    </section>
  )
}

export default PhoneMockup
