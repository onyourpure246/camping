import LoadingCard from '@/components/Card/LoadingCard'
import LandmarkContainer from '@/components/Home/LandmarkContainer'
import { Button } from '@/components/ui/button'
import React from 'react'
import { Suspense } from 'react'

const HomePage = () => {
  return (
    <section>

      <Suspense fallback={<LoadingCard />}>
        <LandmarkContainer />
      </Suspense>

    </section>
  )
}

export default HomePage