import React from 'react'
import { Button } from '@/components/ui/button'
import FormInput from '@/components/Form/FormInput'
import { SubmitButton } from '@/components/Form/Buttons'
import FormContainer from '@/components/Form/FormContainer'
import { createProfileAction } from '@/actions/actions'
import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'



const CreateProfilePage = async () => {
  const user = await currentUser()
  if (user?.privateMetadata.hasProfile) redirect('/')

  return (
    <section>
        <h1 className="text-2xl font-semibold mb-5 text-center">New User</h1>
        <div className='border p-8 rounded-md'>

            <FormContainer action={createProfileAction}>
                <div className='grid md:grid-cols-2 gap-4 mt-4'>

                <FormInput
                name="firstName"
                type="text"
                label="First Name"
                placeholder='First Name'
                />

                <FormInput
                name='lastName'
                type='text'
                label='Last Name'
                placeholder='Last Name'
                />

                <FormInput
                name='userName'
                type='text'
                label='Username'
                placeholder='Username'
                />
                </div>

                <SubmitButton text="Create Profile" size='lg' className='font-bold'/>
                
            </FormContainer>

        </div>
    </section>
  )
}

export default CreateProfilePage