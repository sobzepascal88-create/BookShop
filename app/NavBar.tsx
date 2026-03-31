import Link from 'next/link'
import {FaBookReader} from 'react-icons/fa'

function NavBar() {
  const links = [
    {label: 'Books', href:'/books'},
    {label : 'Categories', href:'/categories'}
  ]
  return (
      <nav className='flex space-x-8 border-b mb-5 px-5 h-14 items-center'>
        <Link href='/'><FaBookReader size={32}/></Link>
        <ul className='flex space-x-6'>
          {links.map(link=>
            <Link 
            href={link.href} key={link.href} className='text-zinc-500 hover:text-zinc-900 transition-colors'>{link.label}</Link>)}
        </ul>
      </nav>    
  )
}

export default NavBar
