import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import ScrollProgress from '../component/ScrollProgress'
import Hero from '../component/Hero'
import Main from '../component/Main'
import Circle from '../component/Circle'
import ClassPayments from '../component/ClassPayments'
import CampusLife from '../component/CampusLife'
import Faq from '../component/Faq'
import Footer from '../component/Footer'

const Home = () => {
  return (
 <LazyMotion features={domAnimation}>
 <MotionConfig reducedMotion='user'>
<ScrollProgress/>

 {/* Hero */}
<Hero/>
 {/* Hero */}

 {/* Main */}
<Main/>
 {/* Main */}

 {/* Circle */}
<Circle/>
 {/* Circle */}

 {/* Class payments */}
<ClassPayments/>
 {/* Class payments */}

 {/* Campus life */}
<CampusLife/>
 {/* Campus life */}

 {/* FAQ */}
<Faq/>
 {/* FAQ */}

 {/* Footer */}
<Footer/>
 {/* Footer */}
 </MotionConfig>
 </LazyMotion>
  )
}

export default Home
