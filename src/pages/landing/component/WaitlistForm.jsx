import * as m from 'motion/react-m'

// Email form shared by the hero and the footer
const WaitlistForm = ({ email, onEmailChange, onJoin }) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    onJoin()
  }

  return (
    <form onSubmit={handleSubmit} className='flex w-full flex-col gap-3 sm:flex-row sm:gap-0 sm:rounded-[24px] sm:bg-white'>
      <input
        type='email'
        required
        value={email}
        onChange={(e) => onEmailChange(e.target.value)}
        placeholder='Enter your email address'
        aria-label='Email address'
        autoComplete='email'
        className='outfit h-[50px] w-full min-w-0 shrink-0 rounded-[24px] bg-[#FFFFFF] px-4 sm:flex-1 text-base text-[#000000] placeholder:text-[#000000] outline-none border-[0.45px] border-[#B9C0DA]'
      />
      <m.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.95 }}
        type='submit'
        className='inter h-[50px] shrink-0 cursor-pointer whitespace-nowrap rounded-[14px] bg-[#171717] px-[23px] text-base font-semibold text-white transition-colors hover:bg-[#262626]'
      >
        Join Dasch’s waitlist
      </m.button>
    </form>
  )
}

export default WaitlistForm
