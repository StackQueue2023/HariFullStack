import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './Login/Login'
import { BrowserRouter, Route, RouterProvider, Routes } from 'react-router-dom'
import Home from './Home/Home'
import Contact from './Contact/Contact'
import About from './About/About'
import Navigate from './Navigate/Navigate'
import {createBrowserRouter} from 'react-router-dom'
import Reference from './Reference/Reference'
import Product from './Product/Product'

 const provide=createBrowserRouter([
        {
          path:"/",
          element:<Home/>,
          children:[
            {
              path:"login",
              element:<Login/>
            },
            {
              path:"about",
              element:<About/>,
              children:[
                {
              path:"navigate",
              element:<Navigate />
            },
            {
              path:"contact",
              element:<Contact/>
            },
              ]
            },
            {
              path:"reference",
              element:<Reference/>
            },
            {
              path:"product",
              element:<Product/>
            }
          ]
        }
])

function App() {

  return (
    // Fragments
    <>
    {/* npm install  */}
     <RouterProvider router={provide} />
    </>
  )
}

export default App
