import { fetchFavorites } from '@/actions/actions'
import LandmarkLists from '@/components/Home/LandmarkLists'
import React from 'react'

const FavoritePage = async () => {

  const favorites = await fetchFavorites()

  return (
    <LandmarkLists landmarks={ favorites }/>
  )
}

export default FavoritePage