'use client'

import React from 'react'
import { SignOutButton } from '@clerk/nextjs'
import { toast } from 'sonner'
import { Button } from '../ui/button'



const SignOutLink = () => {
  return (
    <SignOutButton redirectUrl='/'>
        <button
        onClick={() => toast.success("You have been signed out")}
      >
        Sign Out
      </button>
    </SignOutButton>
  )
}

export default SignOutLink