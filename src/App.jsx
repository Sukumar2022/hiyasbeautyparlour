import React from 'react'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './AppLayout'
import Home from './pages/Home'
// import Home_banner1 from './pages/Home_banner1'
import Aboutus from './pages/Aboutus'
import Services from './pages/Services'
import Packages from './pages/Packages'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
const App = () => {
  const routes=createBrowserRouter([
    {
      path:'/',
      element:<AppLayout/>,
      children:[
        {
        index:true,
        element:<Home/>,
      },
      {
        path:'/about',
        element:<Aboutus/>
      },
      {
        path:'/services',
        element:<Services/>
      },
      {
        path:'/packages',
        element:<Packages/>
      },
      {
        path:'/gallery',
        element:<Gallery/>
      },
      {
        path:'/contact',
        element:<Contact/>
      },
    ]
    }
  ])
  return (
   <RouterProvider router={routes}/> 
  )
}

export default App