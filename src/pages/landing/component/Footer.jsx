import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import SplitHeading from './SplitHeading'
import useInView from './useInView'
import WaitlistForm from './WaitlistForm'
import WaitlistModal from './WaitlistModal'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [ref, run] = useInView(0.3)
  const reveal = run ? 'fade-up' : 'opacity-0'

  return (
  <>
  {/* container */}
  <footer className='w-full overflow-hidden bg-[#000000]'>
    <div ref={ref} className='mx-auto max-w-[1048px] px-5 md:px-8 xl:px-5 py-20 text-center md:py-[118px]'>
      <SplitHeading className='text-balance text-[clamp(2.5rem,4.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.055em] text-white'>
        Be first to try Dasch.
      </SplitHeading>
      <p style={{ '--delay': '0.15s' }} className={`${reveal} mt-6 text-balance text-base text-[#B8B8B8] md:text-lg`}>
        Join the waitlist and we’ll tell you when it opens.
      </p>
      <div style={{ '--delay': '0.3s' }} className={`${reveal} mt-9`}>
        <WaitlistForm email={email} onEmailChange={setEmail} onJoin={() => setModalOpen(true)}/>
      </div>
    </div>
  </footer>

  <AnimatePresence>
    {modalOpen && <WaitlistModal email={email} onClose={() => setModalOpen(false)}/>}
  </AnimatePresence>
  {/* container */}
  </>
  )
}

export default Footer
