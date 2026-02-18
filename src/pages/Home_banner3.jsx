import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
const Home_banner3 = () => {
  return (
    <div className='flex justify-center items-center flex-wrap gap-1 p-10 h-auto w-full'>
        <motion.img src='/images/b31.jpg' className='h-100 w-130 lg:h-180 lg:w-160 rounded-lg' />
        <div className='flex flex-col justify-around items-center md:justify-between gap-5 m-10'>
            <span className='text-pink-500 p-1 rounded uppercase'>About us</span>
            <h1 className='text-5xl text-center md:text-left md:text-6xl w-110 font-extrabold '>Welcome to <br/> Hiya's Beauty Parlour</h1>
            <p className='w-100 md:w-130 text-lg md:text-xl p-3'>Confidence starts with taking care of yourself, and at <span className='font-bold'>Hiya's Beauty Parlour</span>, it is our goal to assist you in both looking and feeling great. Our team, with a combined 6+ years of experience and 150+ happy clients is ready to offer you a very comfortable, accurate, and luxurious time. We are more than a salon—we are the place where all your beauty needs are met.</p>
            <Link> <button className='d-btn'>About Us</button> </Link>
        </div>
    </div>
  )
}

export default Home_banner3