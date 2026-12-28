import { useState } from 'react'
import SplitHeading from './SplitHeading'
import useInView from './useInView'

const questions = [
  {
    question: 'What is Dasch?',
    answer: 'Dasch makes it easier to collect group payments, split shared expenses and manage contributions. Everyone can see what’s been paid without the usual group chat confusion.',
  },
  {
    question: 'Do I need to download the Dasch app to make a payment?',
    answer: 'No. You can open a shared payment link, enter your details and complete your payment using your bank app.',
  },
  {
    question: 'How do I know if my payment was successful?',
    answer: 'Dasch automatically updates your payment status once the payment provider confirms your transaction. You’ll also receive a payment receipt.',
  },
  {
    question: 'Can I see who has paid?',
    answer: 'Yes. Collection organisers can view payment progress and see who has paid and who is yet to pay.',
  },
  {
    question: 'Can I split payments with friends?',
    answer: 'Yes. You can divide a shared expense equally, assign custom amounts or split it by shares.',
  },
  {
    question: 'How does a Dasch Circle work?',
    answer: 'A Circle brings people together around a shared financial goal. Members agree to the contribution rules, contribute towards the target and track progress together.',
  },
  {
    question: 'Who receives the money collected?',
    answer: 'Payments go through licensed payment partners to the designated recipient. Dasch does not hold customer funds.',
  },
  {
    question: 'Is my money safe with Dasch?',
    answer: 'Dasch is designed around transparent payment records, verified recipients and licensed payment partners. Group collections and Circles also require two-person approval before payouts.',
  },
  {
    question: 'Does Dasch charge transaction fees?',
    answer: 'Class Collection is planned to have a flat ₦50 fee per payment. Split and Circle are planned to be free during the pilot. Final fees will be communicated before launch.',
  },
  {
    question: 'How can I get access to Dasch?',
    answer: 'Join the waitlist with your email address. We’ll share updates and let you know when Dasch is ready for your campus.',
  },
]

const FaqItem = ({ id, question, answer, defaultOpen }) => {
  const [ref, run] = useInView(0.2)
  const [open, setOpen] = useState(defaultOpen)

  return (
    <li ref={ref} className='border-b border-[#D3D1DB]'>
      <div className={`${run ? 'fade-up' : 'opacity-0'} pb-3`}>
        <h3>
          <button
            type='button'
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls={id}
            className='flex w-full cursor-pointer items-center justify-between gap-4 pb-3 pt-6 text-left text-lg font-semibold leading-7 text-[#1E1830] transition-colors hover:text-[#5F5B6B] md:text-xl md:leading-7'
          >
            {question}
            <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' className={`shrink-0 transition-[rotate] duration-300 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}>
              <path d='M6 9l6 6 6-6'/>
            </svg>
          </button>
        </h3>

        {/* the row grows from 0 to the height of the answer */}
        <div
          id={id}
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
        >
          <div className='overflow-hidden'>
            <p className='pb-3 pr-6 text-base leading-6 text-[#5F5B6B] md:pr-0'>{answer}</p>
          </div>
        </div>
      </div>
    </li>
  )
}

const Faq = () => {
  const [headingRef, headingRun] = useInView(0.4)
  const reveal = headingRun ? 'fade-up' : 'opacity-0'

  return (
  <>
  {/* container */}
  <section id='faq' className='w-full overflow-hidden bg-[#FFFFFF]'>
    <div className='mx-auto max-w-[1240px] px-5 py-20 md:px-8 lg:py-[94px] xl:px-5'>
      <div ref={headingRef} className='text-center'>
        <p className={`${reveal} text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#5F5B6B]`}>Good questions. Clear answers.</p>
        <SplitHeading className='mt-2 text-balance text-[clamp(1.875rem,3.6vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-[#1E1830]'>
          A few things you might be wondering.
        </SplitHeading>
      </div>

      {/* questions */}
      <ul className='mt-5 md:mt-6'>
        {questions.map((item, i) => (
          <FaqItem key={item.question} id={`faq-answer-${i + 1}`} defaultOpen={i === 0} {...item}/>
        ))}
      </ul>
      {/* end of questions */}
    </div>
  </section>
  {/* container */}
  </>
  )
}

export default Faq
