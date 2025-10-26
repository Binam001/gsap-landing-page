import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/all'
import { useRef } from 'react'
import { useMediaQuery } from 'react-responsive'

const Hero = () => {
  const videoRef = useRef();

  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const heroSplit = new SplitText('.title', {type: 'chars, words'});
    const paragraphSplit = new SplitText('.subtitle', {type: 'lines'});

    heroSplit.chars.forEach((char, i) => {
  char.classList.add('text-gradient')

  // Initial "fall & splash" entry
  gsap.fromTo(char,
    {
      y: -150,
      opacity: 0,
      rotation: gsap.utils.random(-30, 30),
      scale: 0.5,
    },
    {
      y: 0,
      opacity: 1,
      rotation: 0,
      scale: 1,
      duration: 2,
      ease: "elastic.out(1, 0.5)",
      delay: i * 0.12,
    }
  )

  // Ice cube vibration wobble after landing ❄️
  gsap.to(char, {
    rotation: gsap.utils.random(-3, 3),
    y: gsap.utils.random(-3, 3),
    repeat: -1,
    yoyo: true,
    duration: gsap.utils.random(1.5, 2),
    ease: "sine.inOut",
    delay: 1 + i * 0.12, // starts after letters arrive
  })
})


    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: 'expo.out',
      stagger: 0.06,
      delay: 0.6,
    })

    gsap.timeline({
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      }
    })
      .to('.left-leaf', {y: -200}, 0)
      .to('.right-leaf', {y: 200}, 0)
      .to('.arrow-down', {y: 100}, 0)

      const startValue = isMobile ? 'top 50%' : 'center 60%';
      const endValue = isMobile ? '200% top' : 'bottom top';

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: 'video',
          start: startValue,
          end: endValue,
          scrub: true,
          pin: true,
        }
      })

      videoRef.current.onloadedmetadata = () => {
        tl.to(videoRef.current, {
          currentTime: videoRef.current.duration
        })
      }
  }, []);
  return (
    <>
      <section id='hero' className='noisy'>
        <h1 className="title">MOJITO</h1>

        <img
          src='/images/hero-left-leaf.png'
          alt='left-leaf'
          className='left-leaf'
        />
        <img
          src='/images/hero-right-leaf.png'
          alt='right-leaf'
          className='right-leaf'
        />
        <img
          src='/images/arrow.png'
          alt='arrow'
          className='arrow-down'
        />

        <div className="body">
          <div className="content">
            <div className="space-y-5 hidden md:block">
              <p>Cool. Crisp. Classic.</p>
              <p className="subtitle">
                Sip the Spirit <br /> of Summer
              </p>
            </div>

            <div className="view-cocktails">
              <p className="subtitle">
                Every cocktail on our menu is a blend of premium ingredients, creative flair, and timeless recipes - designed to delight your senses.
              </p>
              <a href="#cocktails">View Cocktails</a>
            </div>
          </div>
        </div>
      </section>

      <div className="video absolute inset-0">
        <video
          ref={videoRef}
          src='/videos/output.mp4'
          muted
          playsInline
          preload='auto'
        />
      </div>
    </>
  )
}

export default Hero