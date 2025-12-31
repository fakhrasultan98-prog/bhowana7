import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
    <Link href="/"className='text-red-500 p-8' >Home</Link>
    <Link href="/about"className='text-yellow-500 p-8'>About</Link>
    <Link href="/contact"className='text-green-500 p-8'>Contact</Link>
    </div>
  )
}

export default Navbar
