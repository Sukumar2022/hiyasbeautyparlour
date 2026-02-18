import React from 'react'

const ReviewCard = ({title,r_text,r_name}) => {
  return (
    <div className='h-70 w-90 md:w-130 flex justify-around items-center rounded-2xl bg-amber-100'>
        <div className='text-7xl text-red-400 p-4'>
        <i className="ri-user-heart-fill"></i>
        </div>
        <div className='flex flex-col justify-center  p-4 gap-2 text-left'>
            <h4 className='font-bold'>{title}</h4>
            <p>"{r_text}"</p>
            <span className='p-2 text-pink-500'>|| {r_name}  ||</span>
        </div>
    </div>
  )
}

export default ReviewCard