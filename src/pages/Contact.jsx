import React from 'react'
import WhatsAppButton from '../components/WhatsAppButton'

const Contact = () => {
  return (
    <>
    <div className="flex justify-around items-center flex-wrap p-10">
    <img src="/images/c1.jpeg" className="h-140 w-160 rounded-bl-4xl rounded-tr-4xl "></img>
      <div>
        <span className="text-pink-500 p-1 rounded uppercase">
          contact
        </span>
        <h1 className="text-6xl font-extrabold w-90 md:w-120 ">
          Simply contact us with our  official whatsapp!
        </h1>
        <WhatsAppButton> Contact us </WhatsAppButton>
      </div>
      
    </div>
    
    </>
  )
}

export default Contact