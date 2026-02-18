import React from 'react'
import SmallCard from '../components/SmallCard'

const Home_banner2 = () => {
  return (
    <div className='flex justify-around items-center flex-wrap gap-3 bg-[#ebe7e6] p-10 h-auto w-full'>
        <SmallCard img_add='/images/imgi_3_facial.png' card_text='Facial' img_h='h-25 w-22'/>
        <SmallCard img_add='/images/imgi_4_base.png' card_text='Natural Makeup' img_h='h-25 w-22'/>
        <SmallCard img_add='/images/imgi_5_beauty.png' card_text='Luxiary Skincare' img_h='h-25 w-22'/>
        <SmallCard img_add='/images/imgi_6_healthcare.png' card_text='Top Quality brand' img_h='h-25 w-22'/>
        <SmallCard img_add='/images/imgi_7_face-wash.png' card_text='Hydration boost' img_h='h-25 w-22'/>
    </div>
  )
}

export default Home_banner2