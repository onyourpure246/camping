import React from 'react'
import { Button } from '@/components/ui/button'
import FormInput from '@/components/Form/FormInput'
import { SubmitButton } from '@/components/Form/Buttons'
import FormContainer from '@/components/Form/FormContainer'
import { createLandmarkAction } from '@/actions/actions'
import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import CategoryInput from '@/components/Form/CategoryInput'
import TextAreaInput from '@/components/Form/TextAreaInput'
import ProvinceInput from '@/components/Form/ProvinceInput'
import MapLandmark from '@/components/Map/MapLandmark'
import ImageInput from '@/components/Form/ImageInput'



const CreateProfilePage = async () => {

    return (
        <section>
            <h1 className="text-2xl font-semibold mb-5 text-center">Add New Landmark</h1>
            <div className='border p-8 rounded-md'>

                <FormContainer action={createLandmarkAction}>
                    <div className='grid md:grid-cols-2 gap-4 mt-4'>

                        <FormInput
                            name="name"
                            type="text"
                            label="Landmark Name"
                            placeholder='Landmark Name'
                        />

                        <CategoryInput />
                    </div>

                    <TextAreaInput
                        name="description"
                        labelText="Description"
                    />

                    <div className='grid md:grid-cols-2 gap-4 mt-4'>
                        <FormInput
                            name="price"
                            type="number"
                            label="Price"
                            placeholder='Price'
                        />

                        <ProvinceInput />
                    </div>

                    <ImageInput />

                    <MapLandmark />


                    <SubmitButton text="Add New Landmark" size='lg' className='font-bold' />

                </FormContainer>

            </div>
        </section>
    )
}

export default CreateProfilePage