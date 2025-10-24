import React from 'react'
import { fetchLandmarks } from '@/actions/actions'
import LandmarkLists from './LandmarkLists'
import { LandmarkCardProps } from '@/utils/types'



const LandmarkContainer = async () => {
  const landmarks: LandmarkCardProps[] = await fetchLandmarks()
  console.log(landmarks)

  return (
    <div>
      <LandmarkLists landmarks={landmarks} />
    </div>
  )
}

export default LandmarkContainer