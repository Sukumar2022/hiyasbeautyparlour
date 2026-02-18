import React from 'react'

const ServiceCard = ({style,title}) => {
  return (
    <div className={style}>
        <div className='flex justify-around items-center absolute bottom-2 right-20 rounded bg-amber-50 p-3'>
            <p className='capitalize text-xl'>{title} <i class="ri-arrow-right-circle-line"></i></p>
        </div>
    </div>
  )
}

export default ServiceCard