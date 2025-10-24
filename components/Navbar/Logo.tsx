import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
// import logoImg from '../../assets/img/logo-black.png'
import logoImg from '@/assets/img/camping-logo-trans.png'

const Logo = () => {
  return (
      <Link href="/"><Image src={logoImg} alt="Camping" width={80} />
      </Link>
  )
}

export default Logo