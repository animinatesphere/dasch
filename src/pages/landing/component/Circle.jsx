import LoopVideo from './LoopVideo'
import SplitHeading from './SplitHeading'
import useInView from './useInView'
import useScrollScrub from './useScrollScrub'
import video from '../../../assets/dash v.mp4.mp4'

const Circle = () => {
  const [videoRef, videoRun] = useInView(0.3)
  // the video grows and straightens as it scrolls in
  const frameRef = useScrollScrub({ scale: 0.8, rotate: -5 }, { end: 'top 40%' })
  const [textRef, textRun] = useInView(0.3)
  const reveal = textRun ? 'fade-up' : 'opacity-0'

  return (
  <>
  {/* container */}
  <section className='w-full overflow-hidden bg-[#FFFFFF]'>
    <div className='mx-auto grid max-w-[1138px] items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8 lg:grid-cols-[429px_1fr] lg:gap-20 lg:py-[150px] xl:gap-[169px] xl:px-5'>

      {/* video */}
      <div ref={frameRef} className='mx-auto w-full max-w-[429px]'>
        <div ref={videoRef} data-scrub>
        <div className={`${videoRun ? 'fade-up' : 'opacity-0'} relative aspect-[4/5] overflow-hidden rounded-lg bg-linear-to-b from-[#D9C3AA] via-[#E6D2BC] to-[#DCC5A9]`}>
          <LoopVideo
            src={video}
            label='Start a circle: people join one by one and a ring fills up as their contributions come in'
            className={`absolute inset-0 h-full w-full object-cover transition-[scale] duration-[1800ms] ease-out motion-reduce:transition-none ${videoRun ? 'scale-100' : 'scale-110'}`}
          />
        </div>
        </div>
      </div>
      {/* end of video */}

      {/* text */}
      <div ref={textRef} className='lg:pt-20'>
        <div className={`${reveal} flex flex-wrap items-center gap-x-2.5 gap-y-2 uppercase text-[#66666E]`}>
          <span className='text-[13px] font-medium tracking-[0.09em]'>Circle contributions</span>
          <span className='rounded-full bg-[#EBEBEB] px-2 py-0.5 text-[11px] font-semibold tracking-[0.09em] text-[#55555C]'>Coming soon</span>
        </div>
        <SplitHeading className='plus mt-5 max-w-[430px] text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-none tracking-[-0.06em] text-[#111114]'>
          Bring your people together around one money plan.
        </SplitHeading>
        <p style={{ '--delay': '0.3s' }} className={`${reveal} mt-5 max-w-[420px] text-lg leading-7 text-[#66666E] lg:text-xl lg:leading-7`}>
          Set the amount, share the invite, and track contributions in one place.
        </p>
      </div>
      {/* end of text */}
    </div>
  </section>
  {/* container */}
  </>
  )
}

export default Circle
