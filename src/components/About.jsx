import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/all'

const About = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create('#about h2', {
      type: 'words'
    })

    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: '#about',
        start: 'top center',
        toggleActions: "play reverse play reverse",
      }
    })

    scrollTimeline
      .from(titleSplit.words, {
        opacity: 0,
        duration: 1,
        yPercent: 100,
        ease: 'expo.out',
        stagger: 0.02,
      })
      .from('.top-grid #abt1', {
        opacity: 0,
        duration: 0.5,
        x: -100,
        ease: 'power1.inOut',
      }, '-=0.5')
      .from('.top-grid #abt2', {
        opacity: 0,
        duration: 0.5,
        y: -100,
        ease: 'power1.inOut',
      }, '-=0.5')
      .from('.top-grid #abt5', {
        opacity: 0,
        duration: 0.5,
        x: 100,
        ease: 'power1.inOut',
      }, '-=0.5')
      .from('.bottom-grid #abt3, .bottom-grid #abt4', {
        opacity: 0,
        duration: 0.5,
        y: 100,
        delay: 0.3,
        ease: 'power1.inOut',
      })
  })

  return (
    <div id='about'>
      <div className="mb-1 px-5 md:px-0">
        <div className="content">
          <div className="md:col-span-8">
            <p className="badge">Best Cocktails</p>
            <h2>
              Where every detail matters
              <span className="text-white"> - </span>
              from muddle to garnish
            </h2>
          </div>
          <div className="sub-content">
            <p>
              Every cocktail we serve is a reflection of our obsession with detail - from the first muddle to the final garnish. That care is what turns a simple drink into something turly memorable.
            </p>
            <div>
              <p className="md:text-3xl text-xl font-bold">
                <span>4.5</span>/5
              </p>
              <p className="text-sm text-white-100">
                More than +12000 customers
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="top-grid">
        <div id='abt1' className="md:col-span-3">
          <div className="noisy" />
          <img src="/images/abt1.png" alt="grid-img-1" />
        </div>
        <div id='abt2' className="md:col-span-6">
          <div className="noisy" />
          <img src="/images/abt2.png" alt="grid-img-2" />
        </div>
        <div id='abt5' className="md:col-span-3">
          <div className="noisy" />
          <img src="/images/abt5.png" alt="grid-img-5" />
        </div>
      </div>

      <div className="bottom-grid">
        <div id='abt3' className="md:col-span-8">
          <div className="noisy" />
          <img src="/images/abt3.png" alt="grid-img-3" />
        </div>
        <div id='abt4' className="md:col-span-4">
          <div className="noisy" />
          <img src="/images/abt4.png" alt="grid-img-4" />
        </div>
        
      </div>

    </div>
  )
}

export default About