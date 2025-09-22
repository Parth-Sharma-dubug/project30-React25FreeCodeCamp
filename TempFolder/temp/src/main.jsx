import React, { Children } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Home from './components/Home.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
// import './index.css'
const router=createBrowserRouter([{
    path:"/",
    element:<App/>,
    Children:[{
      path:"/about",
      element:<About/>
    },{
      path:"/contact",
      element:<Contact/>
    },{
      path:"/contact",
      element:<Home/>
    }]
}])
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router}/>
  </React.StrictMode>,
)
