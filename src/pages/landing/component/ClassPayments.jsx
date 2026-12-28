import CountUp from './CountUp'
import SplitHeading from './SplitHeading'
import TiltCard from './TiltCard'
import useInView from './useInView'
import useScrollScrub from './useScrollScrub'

const ClassPayments = () => {
  const [textRef, textRun] = useInView(0.3)
  const [cardRef, cardRun] = useInView(0.35)
  // the card swings in from the right
  const swingRef = useScrollScrub({ x: 60, rotate: 6 }, { end: 'top 45%' })
  const textReveal = textRun ? 'fade-up' : 'opacity-0'
  const cardReveal = cardRun ? 'fade-up' : 'opacity-0'

  return (
  <>
  {/* container */}
  <section className='w-full overflow-hidden bg-[#FFFFFF]'>
    <div className='mx-auto grid max-w-[1151px] items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8 lg:grid-cols-[1fr_440px] lg:gap-20 lg:py-[147px] xl:px-5'>

      {/* text */}
      <div ref={textRef}>
        <p className={`${textReveal} text-[13px] font-medium uppercase tracking-[0.11em] text-[#66666E]`}>Class payments</p>
        <SplitHeading className='plus mt-5 max-w-[430px] text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-none tracking-[-0.06em] text-[#111114]'>
          Collect for books and handouts without the <span className='whitespace-nowrap'>back-and-forth.</span>
        </SplitHeading>
        <div className='mt-6 text-lg leading-7 text-[#66666E] lg:text-xl lg:leading-7'>
          {['A payment link.', 'A clear record.', 'A smoother collection.'].map((line, i) => (
            <p key={line} style={{ '--delay': `${0.35 + i * 0.15}s` }} className={textReveal}>{line}</p>
          ))}
        </div>
      </div>
      {/* end of text */}

      {/* payment card */}
      <div ref={swingRef} className='mx-auto w-full max-w-[440px]'>
        <div ref={cardRef} data-scrub>
        <TiltCard>
        <div
          role='img'
          aria-label='Dasch receipt: GST 102 Course handout, ₦2,500 paid to Ada Okafor, class rep. Payment confirmed, collection code DSH-0248'
          className={`${cardReveal} rounded-[20px] border border-[#D8D6DF] bg-white p-5 text-[#1E1830] transition-shadow duration-300 hover:shadow-xl min-[375px]:p-6`}
        >
          <p className='text-[13px] font-medium text-black'>Dasch / Class payments</p>
          <p className='mt-4 text-[22px] font-semibold leading-8 min-[375px]:text-2xl min-[375px]:leading-8'>GST 102 Course handout</p>
          <p className='mt-4 text-[15px] text-[#66666E]'>Seller · Ada Okafor, Class rep</p>
          <p className='mt-5 text-[38px] font-semibold leading-[46px] tracking-[-0.03em] tabular-nums'>
            ₦<CountUp to={2500} run={cardRun}/>
          </p>

          <div style={{ '--delay': '0.9s' }} className={`${cardReveal} mt-5 inline-flex h-9 items-center gap-2.5 rounded-full bg-[#E5F6EE] px-3.5 text-[15px] font-semibold text-[#15603F]`}>
            <svg width='20' height='20' viewBox='0 0 20 20' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
              <path
                d='M3 10.5l4.5 4.5L17 4.5'
                pathLength='100'
                strokeDasharray='101 200'
                strokeDashoffset={cardRun ? 0 : 101}
                className='check-draw'
              />
            </svg>
            Confirmed
          </div>
          <p style={{ '--delay': '1.05s' }} className={`${cardReveal} mt-4 text-[13px] font-medium text-[#15603F]`}>Payment confirmed by provider</p>

          <div style={{ '--delay': '1.25s' }} className={`${cardReveal} mt-4 bg-[#F4F4F4] px-4 py-3.5`}>
            <p className='text-[13px] uppercase text-[#66666E]'>Your collection code</p>
            <p className='mt-1 text-2xl font-semibold leading-8'>DSH–0248</p>
            <p className='mt-1 text-[13px] text-[#66666E]'>Show this code when collecting.</p>
          </div>
        </div>
        </TiltCard>
        </div>
      </div>
      {/* end of payment card */}
    </div>
  </section>
  {/* container */}
  </>
  )
}

export default ClassPayments
