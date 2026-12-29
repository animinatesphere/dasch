import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import logo from '../../../assets/image 4.jpg'

const links = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'FAQ', href: '#faq' },
]

// each menu row slides in just after the one before it
const menuItem = {
  hidden: { opacity: 0, x: -24 },
  shown: { opacity: 1, x: 0 },
}

// hamburger lines that turn into an X
const lines = [
  { closed: { rotate: 0, y: -5 }, open: { rotate: 45, y: 0 } },
  { closed: { opacity: 1 }, open: { opacity: 0 } },
  { closed: { rotate: 0, y: 5 }, open: { rotate: -45, y: 0 } },
]

const Navbar = ({ onJoin }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleJoin = () => {
    setMenuOpen(false)
    onJoin()
  }

  return (
  <>
  {/* container */}
  <header className="relative z-20 w-full bg-[#000000]">
    <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 md:px-8 lg:px-16">
      <a href="/" className="shrink-0">
        <img src={logo} alt="Dasch" width="53" height="37" />
      </a>

      {/* desktop links */}
      <div className="hidden items-center space-x-8 md:flex">
        {links.map(({ label, href }) => (
          <a key={href} href={href} className="nav-link text-[#FFFFFF] inter py-3 font-normal hover:text-gray-300">{label}</a>
        ))}
      </div>

      <button
        type="button"
        onClick={handleJoin}
        className="inter hidden h-[50px] cursor-pointer items-center justify-center whitespace-nowrap rounded-[14px] bg-[#171717] px-[23px] text-base font-semibold text-white transition-colors hover:bg-[#262626] md:flex"
      >
        Join Dasch’s waitlist
      </button>

      {/* hamburger */}
      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        className="flex h-[50px] w-[50px] cursor-pointer items-center justify-center rounded-[14px] bg-[#171717] text-white md:hidden"
      >
        <span aria-hidden="true" className="relative h-6 w-6">
          {lines.map((variants, i) => (
            <m.span
              key={i}
              variants={variants}
              initial={false}
              animate={menuOpen ? 'open' : 'closed'}
              className="absolute inset-x-1 top-[11px] h-0.5 rounded-full bg-current"
            />
          ))}
        </span>
      </button>
    </nav>

    {/* mobile menu */}
    <AnimatePresence>
    {menuOpen && (
      <m.div
        initial="hidden"
        animate="shown"
        exit="hidden"
        variants={{
          hidden: { opacity: 0, y: -16 },
          shown: { opacity: 1, y: 0, transition: { duration: 0.25, staggerChildren: 0.06 } },
        }}
        id="mobile-menu" className="absolute inset-x-0 top-full flex flex-col border-t border-white/10 bg-[#000000] px-5 pb-6 pt-2 md:hidden">
        {links.map(({ label, href }) => (
          <m.a variants={menuItem} key={href} href={href} onClick={() => setMenuOpen(false)} className="inter py-3 text-lg text-[#FFFFFF] hover:text-gray-300">{label}</m.a>
        ))}
        <m.button
          variants={menuItem}
          type="button"
          onClick={handleJoin}
          className="inter mt-3 h-[50px] w-full cursor-pointer rounded-[14px] bg-[#171717] text-base font-semibold text-white transition-colors hover:bg-[#262626]"
        >
          Join Dasch’s waitlist
        </m.button>
      </m.div>
    )}
    </AnimatePresence>
  </header>
  {/* container */}

  </>
  )
}

export default Navbar
