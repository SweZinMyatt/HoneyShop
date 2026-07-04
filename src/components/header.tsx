import Images from '#/lib/constant/images'
import navLinks from '#/lib/constant/nav-links'
import { Link } from '@tanstack/react-router'
import { ButtonDefault } from './button'

function Header() {
  return (
    <div className="flex justify-between items-center max-w-6xl mx-auto">
      <img src={Images.Logo} alt="Shop-Logo"></img>
      <ul className='flex gap-4 uppercase'>
        {navLinks.map((link) => (
          <li key={link.title}>
            <Link to={link.href}>{link.title}</Link>
          </li>
        ))}
      </ul>
      <div className='flex items-center'>
        <img src={Images.Cart} alt="cart"></img>
        <ButtonDefault label="contact" className=' uppercase rounded-non bg-honey' />
      </div>
    </div>
  )
}

export default Header
