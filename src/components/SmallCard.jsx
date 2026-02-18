import React from 'react'
import { motion } from 'motion/react'
const SmallCard = ({img_add,card_text,img_h}) => {
  return (
    <motion.div className='flex flex-col items-center gap-2 p-3' whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }} whileInView={{ opacity: [0, 1], y: [20, 0] }} viewport={{ once: true }}>
      <img src={img_add} className={img_h}></img> 
      {/* h-28 w-28  */}
      <h1 className='text-sm text-center capitalize'>{card_text}</h1>
    </motion.div>
  )
}

export default SmallCard