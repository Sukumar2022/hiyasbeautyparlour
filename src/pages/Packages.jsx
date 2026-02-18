import React from 'react'
import WhatsAppButton from '../components/WhatsAppButton'

const Packages = () => {
  return (
    <>
    <div className="flex justify-around items-center flex-wrap p-10">
      <div>
        <span className="text-pink-500 p-1 rounded uppercase">
          packages
        </span>
        <h1 className="text-6xl font-extrabold w-90 md:w-120">
          For know more about packages contact us
        </h1>
        <WhatsAppButton> Contact us </WhatsAppButton>
      </div>
      <img src="/images/p1.jpg" className="h-140 w-160 rounded-bl-4xl rounded-tr-4xl "></img>
    </div>
    
    </>
  )
}

export default Packages