import { useState } from 'react'
import LoopVideo from './LoopVideo'
import SplitHeading from './SplitHeading'
import useInView from './useInView'
import useScrollScrub from './useScrollScrub'
import splitVideo from '../../../assets/Dasch split.mp4.mp4'
// Temporary low-resolution photos: replace these files in src/assets with your originals, keeping the same names
import classRepsPhoto from '../../../assets/campus-class-reps.png'
import circlesPhoto from '../../../assets/campus-circles.png'
import clarityPhoto from '../../../assets/campus-clarity.png'
import handoutsPhoto from '../../../assets/campus-handouts.png'

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const cards = [
  {
    label: 'For class reps',
    title: <>Collect without <br/>the chasing.</>,
    text: 'Share one payment link and see who has paid, without managing everything by hand.',
    photo: classRepsPhoto,
    alt: 'A class rep on a phone call while hands holding phones reach in from every side',
    color: 'bg-[#FFC2DA]',
    next: true,
  },
  {
    label: 'Split expenses',
    soon: true,
    title: 'Split it your way.',
    text: 'Add people and Dasch splits the total equally, by amounts or by shares.',
    note: 'Sample data · Illustrative preview',
    video: splitVideo,
    alt: 'Split bill screen: adding a fourth person to split a ₦186.40 dinner equally',
    color: 'bg-[#E5E5E5]',
  },
  {
    label: 'Circles',
    soon: true,
    title: 'Everyone in the loop.',
    text: 'Set the amount, share the invite and track contributions together, in one place.',
    photo: circlesPhoto,
    alt: 'Four students in a circle looking down at their phones',
    color: 'bg-[#FDE796]',
    next: true,
  },
  {
    label: 'Clarity, built in',
    title: 'Know where it goes.',
    text: 'See the recipient and account details before you pay. Dasch does not hold the money.',
    photo: clarityPhoto,
    alt: 'A padlock and a shield with a tick, held up by ropes',
    color: 'bg-[#9BE1C0]',
  },
  {
    label: 'Books and handouts',
    title: 'Handouts, sorted.',
    text: 'Share a payment link for course materials, then track payments and collection.',
    photo: handoutsPhoto,
    alt: 'Students in a circle holding up notebooks against the sky',
    color: 'bg-[#000000]',
    dark: true,
  },
]

const Chevron = ({ left }) => (
  <svg width='18' height='18' viewBox='0 0 18 18' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
    <path d={left ? 'M11 4L6 9l5 5' : 'M7 4l5 5-5 5'}/>
  </svg>
)

const CampusLife = () => {
  // the row of cards slides in from the right as you scroll
  const rowRef = useScrollScrub({ x: 180 }, { end: 'top 40%' })
  const [listRef, listRun] = useInView(0.2)
  const [edge, setEdge] = useState({ start: true, end: false })

  const updateEdge = () => {
    const list = listRef.current
    const start = list.scrollLeft < 8
    const end = list.scrollLeft + list.clientWidth > list.scrollWidth - 8
    setEdge((old) => (old.start === start && old.end === end ? old : { start, end }))
  }

  // Move one card left (-1) or right (1)
  const move = (direction) => {
    const list = listRef.current
    const [first, second] = list.children
    list.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }

  const arrow = 'flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#E7E7EE] text-[#111114] transition-colors hover:bg-[#D9D9E3] disabled:cursor-default disabled:bg-[#EEEFF3] disabled:text-[#B4B4BD]'

  return (
  <>
  {/* container */}
  <section id='features' className='w-full overflow-hidden bg-[#FCF8F5] py-16 lg:py-20'>
    <div className='mx-auto max-w-[1172px] px-5 md:px-8 xl:px-5'>
      <SplitHeading className='plus max-w-[1060px] text-[clamp(2.1rem,3.9vw,3.125rem)] font-semibold leading-[1.12] tracking-[-0.06em] text-[#111114]'>
        Built for campus life. <span className='text-[#6B6B78]'>Class payments now. Circles and shared bills soon.</span>
      </SplitHeading>
    </div>

    {/* scrolling cards: start in line with the heading and run off the right edge */}
    <div ref={rowRef}>
    <ul
      ref={listRef}
      data-scrub
      onScroll={updateEdge}
      tabIndex={0}
      aria-label='What you can do with Dasch'
      className='no-scrollbar mt-7 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overflow-y-hidden px-5 md:scroll-px-8 md:px-8 xl:ml-[calc((100%-1132px)/2)] xl:scroll-px-0 xl:pl-0 xl:pr-5'
    >
      {cards.map(({ label, soon, title, text, note, photo, video, alt, color, dark, next }, i) => (
        <li
          key={label}
          style={{ '--delay': `${i * 0.12}s` }}
          className={`${listRun ? 'fade-up' : 'opacity-0'} group relative h-[567px] w-[min(375px,86vw)] shrink-0 snap-start overflow-hidden rounded-[32px] ${color} ${dark ? 'text-white' : 'text-[#111114]'}`}
        >
          <div className='relative z-10 px-6 pt-7 min-[400px]:px-7'>
            <div className='flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.09em] opacity-75'>
              {label}
              {soon && <span className='rounded-full bg-black/10 px-2 py-px text-[10px]'>Coming soon</span>}
            </div>
            <h3 className='mt-2 text-[26px] font-bold leading-[31px] tracking-[-0.03em] min-[400px]:text-[28px]'>{title}</h3>
            <p className='mt-2 text-base leading-[22px] opacity-80'>{text}</p>
            {note && <p className='mt-2 text-[11px] font-medium uppercase tracking-[0.09em] opacity-60'>{note}</p>}
          </div>

          {photo ? (
            <img
              src={photo}
              alt={alt}
              loading='lazy'
              decoding='async'
              className='absolute inset-x-0 bottom-0 h-[340px] w-full origin-bottom-right object-cover object-right-bottom transition-[scale] duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100'
            />
          ) : (
            // wider than the card on purpose: only the grey sides of the video are cropped
            <LoopVideo
              src={video}
              label={alt}
              className='absolute bottom-0 left-1/2 aspect-[720/614] w-[124.5%] max-w-none -translate-x-1/2'
            />
          )}

          {next && (
            <button
              type='button'
              onClick={() => move(1)}
              aria-label='Next card'
              className='absolute bottom-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#111114] transition-[scale] hover:scale-110'
            >
              <Chevron/>
            </button>
          )}
        </li>
      ))}
    </ul>
    </div>
    {/* end of scrolling cards */}

    <div className='mx-auto mt-6 flex max-w-[1172px] justify-end gap-3 px-5 md:px-8 xl:px-5'>
      <button type='button' onClick={() => move(-1)} disabled={edge.start} aria-label='Scroll cards left' className={arrow}><Chevron left/></button>
      <button type='button' onClick={() => move(1)} disabled={edge.end} aria-label='Scroll cards right' className={arrow}><Chevron/></button>
    </div>
  </section>
  {/* container */}
  </>
  )
}

export default CampusLife
