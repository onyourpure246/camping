import React from 'react'
import Logo from './Logo'
import Search from './Search'
import { DarkMode } from './DarkMode'
import DropDownMenu from './DropDownMenu'
import { TextAlignJustify } from 'lucide-react'

const Navbar = () => {
  return (
    <nav>
         <div className="container gap-6 mx-auto max-w-[1320px] relative h-auto p-[20px] flex flex-col md:flex-row md:justify-between md:items-center md:h-[80px]">
            <div>
                <Logo />
            </div>

                <Search />

            <div className='flex gap-4'>
                <DarkMode />
                <DropDownMenu />
            </div>
            <TextAlignJustify className='md:hidden absolute top-6 right-6' />
        </div>
    </nav>
  )
}

export default Navbar