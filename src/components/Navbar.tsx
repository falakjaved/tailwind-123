import React from 'react'
import Link from "next/link"
const Navbar = () => {
  return (
    <div className='flex p-4 font-semibold bg-amber-700 justify-end space-x-14'>
        
        <img className="w-10 h-10 md:w-10 md:h-auto md:rounded-10xl rounded-10xl mx-320" src="/teacher.png" alt="" width="200" height="200"/>
        
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        </div>
        
    
  )
}

export default Navbar