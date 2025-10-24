import React from 'react'
import LandmarkCard from '../Card/LandmarkCard'
import { LandmarkCardProps } from '@/utils/types'
import LoadingCard from '../Card/LoadingCard'


const LandmarkLists = ({ landmarks }: { landmarks: LandmarkCardProps[] }) => {

    return (
        <section className='grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-6'>
            {
                landmarks.map((landmark) => {
                    return <LandmarkCard landmark={landmark} key={landmark.id} />
                })
            }
        </section>
    )
}

export default LandmarkLists