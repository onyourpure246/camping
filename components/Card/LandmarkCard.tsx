import React from 'react'
import Image from 'next/image'
import { LandmarkCardProps } from '@/utils/types'
import Ratings from './Ratings'
import FavoriteToggleButton from './FavoriteToggleButton'

const LandmarkCard = ({ landmark }: { landmark: LandmarkCardProps }) => {
    const { name, image, id, description, province, price, lat, lng, category } = landmark
    return (
        <article className='group relative'>
            <div className='relative h-[300px] rounded-md mb-2'>
                <Image
                    src={image}
                    alt={name}
                    sizes='(max-width:768px) 100vw, 50vw'
                    fill
                    className='object-cover rounded-md group-hover:scale-103 transistion-transform duration-300'
                />
            </div>
            <div className='flex items-center justify-between mt-2'>
                <h3 className='text-sm font-semibold'>{name}</h3>
                <Ratings />
            </div>

            <p className='text-sm mt-1 text-muted-foreground'>{description.substring(0, 50)}</p>

            <div className='mt-2 flex items-center justify-between font-semibold text-sm'>
                <span>THB {price}</span>
                <p>{province}</p>
            </div>
            <div className='absolute top-3 right-3'>
                <FavoriteToggleButton
                    landmarkId={id} />
            </div>

        </article>
    )
}

export default LandmarkCard