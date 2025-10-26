import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { navLinks } from '../../constants'

const Navbar = () => {
  // useGSAP(() => {
  //   const navTween = gsap.timeline({
  //     scrollTrigger: {
  //       trigger: 'nav',
  //       start: 'bottom top'
  //     }
  //   });

  //   navTween.fromTo('nav', {backgroundColor: 'transparent'}, {
  //     backgroundColor: '#00000080',
  //     backdropFilter: 'blur(10px)',
  //     duration: 1,
  //     ease: 'power1.inOut'
  //   });
  // })
  return (
    <nav className='backdrop-blur-lg'>
      <div>
        <a href="#hero" className='flex items-center gap-2'>
          <img src='/images/logo.png' alt='logo' />
          <p>Thunder Hunt</p>
        </a>

        <ul>
          {navLinks.map ((link) => (
            <li key={link.id} className=''>
              <a href={`#${link.id}`}>
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar