import Images from '#/lib/constant/images'
import navLinks from '#/lib/constant/nav-links'
import { Link } from '@tanstack/react-router'
import { ButtonDefault } from './button'

function Header() {
  return (
    <nav className="flex flex-col md:flex-row justify-between space-y-3 items-center  px-20 md:px-15 md:py-0 py-5 max-w-6xl mx-auto">
      <img src={Images.Logo} alt="Shop-Logo" className='w-20 md:w-30 lg:w-45'></img>
      <ul className='flex gap-4 uppercase lg:text-[16px] md:text-[12px] text-[8px]'>
        {navLinks.map((link) => (
          <li key={link.title}>
            <Link to={link.href}>{link.title}</Link>
          </li>
        ))}
      </ul>
      <div className='flex items-center'>
        <img src={Images.Cart} alt="cart" className='lg:size-30 md:size-20 size-10'></img>
        <ButtonDefault label="contact" className='uppercase lg:text-[14px] md:text-[10px] text-[6px] md:w-[70px] w-[40px] hover:text-honey rounded-non bg-honey' />
      </div>
    </nav>
  )
}

export default Header
