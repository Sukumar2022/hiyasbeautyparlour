import React, { useState } from 'react'

const ImageCard = ({imagelink}) => {
  const [isHover, setIsHover] = useState(false)

  return (
    <div
      className="relative h-70 w-70 border rounded-b-4xl overflow-hidden"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      <img
        src={imagelink}
        alt="Beauty Parlour"
        className="h-full w-full object-cover rounded-b-4xl "
      />

      <div
        className={`absolute top-0 left-0 w-full h-full
        bg-black/50 flex items-center justify-center text-white text-xl
        transition-opacity duration-300
        ${isHover ? "opacity-100" : "opacity-0"}`}
      >
        Hiya's Beauty Parlour
      </div>
    </div>
  )
}

export default ImageCard
