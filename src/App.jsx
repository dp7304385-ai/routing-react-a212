import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Register from './Component/Register'
import Layout from './Component/Common/Layout'
import Home from './Component/Home'
import Product from './Component/Product'
import Contact from './Component/Contact'
import NotFound from './Component/NotFound'
import Reducer from './Component/Reducer'
import Memoization from './Component/Memoization'

const router=createBrowserRouter([
  {
    path:'',
    element:<Layout/>,
    children:[
      {
        index:true,
        element:<Home/>
      },
      {
        path:"register",
        element:<Register/>,
      },
      {
        path:"products/:id",
        element:<Product/>,
      },
      {
        path:"contact",
        element:<Contact/>,
      },
      {
        path:"reducer",
        element:<Reducer/>

      },
      {
        path:"Memoization",
        element:<Memoization/>

      },
      {
        path:"*",
        element:<NotFound/>
      },
      
      
    ]
  }
])

function App() {
  

  return (
    <>
    <RouterProvider router={router}/>
    
     </>
   
       
  )
}

export default App
