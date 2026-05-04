
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { StrictMode } from 'react';



// react router import
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Root from './components/Root/Root';
import Home from './components/Home/Home';
import Mobiles from './components/Mobiles/Mobiles';
import Laptops from './components/Laptops/Laptops';


const router = createBrowserRouter ([
  {
    path:'/',
    Component: Root,
    children:[
      {
           index:true, Component:Home
      },
      {
        path:'mobiles', Component:Mobiles
      },
      {
        path:'laptops', Component:Laptops
      }
    ]
    
  },
  {
    path:'App',
    Component: App
  },
 {
   path:'/app2',
  // element: <App />
  Component: App
 }
])









createRoot(document.getElementById('root')).render(
  <StrictMode>
<RouterProvider router={router} /> 
 </StrictMode>,
)
