import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Navbar from './Navbar'
import PhoneMockup from './PhoneMockup'
import SplitHeading from './SplitHeading'
import useScrollScrub from './useScrollScrub'
import WaitlistForm from './WaitlistForm'
import WaitlistModal from './WaitlistModal'

const Hero = () => {
  const [email, setEmail] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  // the phone rises and grows as you scroll
  const phoneRef = useScrollScrub({ y: 60, scale: 0.88, transformOrigin: '50% 0%' }, { end: 'top 20%' })

  return (
  
  <>
  {/* container */}
  <div className='flex min-h-screen w-full flex-col overflow-x-clip bg-[#000000]'>
    {/* Navbar */}
    <Navbar onJoin={() => setModalOpen(true)}/>
{/* end of Navbar */}

    {/* hero */}
    <main className='mx-auto flex w-full max-w-[1048px] flex-1 flex-col items-center px-5 pt-14 text-center md:px-8 md:pt-20 xl:px-5'>
      <SplitHeading as='h1' className='plus text-balance text-[clamp(2.5rem,6.9vw,88.75px)] font-bold leading-[1.14] tracking-[-0.05em] text-[#FFFFFF]'>
        Group money, without <br className='hidden md:block'/>
        the group chat confusion.
      </SplitHeading>
      <p style={{ '--delay': '0.15s' }} className='fade-up urbanist mt-4 max-w-[810px] text-pretty text-lg font-medium text-[#B9BEDF] md:text-[26px] md:leading-8'>
From class handouts to group contributions, Dasch helps students organise shared payments, invite their people, and keep track of who has paid.      </p>

      <div style={{ '--delay': '0.3s' }} className='fade-up mt-8 w-full md:mt-6'>
        <WaitlistForm email={email} onEmailChange={setEmail} onJoin={() => setModalOpen(true)}/>
      </div>

      <div ref={phoneRef} className='mt-14 w-full md:mt-20'>
        <div data-scrub><PhoneMockup/></div>
      </div>
    </main>
    {/* end of hero */}
  </div>

  <AnimatePresence>
    {modalOpen && <WaitlistModal email={email} onClose={() => setModalOpen(false)}/>}
  </AnimatePresence>
  {/* container */}
  </>
  )
}

export default Hero
