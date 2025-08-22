import React, { useRef } from 'react'
import Hero from '../Components/Hero/Hero'
import Popular from '../Components/Popular/Popular'
import Offers from '../Components/Offers/Offers'
import NewCollections from '../Components/NewCollections/NewCollections'
import NewsLetter from '../Components/NewsLetter/NewsLetter'

export const Shop = () => {
  const newCollectionRef = useRef(null);
  const scrollToNewCollections = () => {
    newCollectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <Hero scrollToNewCollections={scrollToNewCollections} />
      <Popular />
      <Offers />
      <NewCollections refProp={newCollectionRef} />
      <NewsLetter />
    </div>
  )
}

export default Shop
