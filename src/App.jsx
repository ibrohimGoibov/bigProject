import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/layout'
import Home from './components/home/home'
import Swagger from './components/swagger/swagger'
import Dbjs from './components/dbjson/dbjs'
import Syncdb from './components/syncdbjson/syncdb'
import Syncswagger from './components/syncSwagger/syncswagger'
import Syncmock from './components/syncmockapi/syncmock'
import Mockapi from './components/mockapi/mockapi'
import './App.css'
import Info from './components/info/info'
import Infoswagger from './components/info/infoswagger'
const App = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            children: [
                {
                    index: true,
                    element: <Home />,
                },
                {
                    path: 'swagger',
                    element: <Swagger />,
                },
                {
                    path: 'dbjson',
                    element: <Dbjs />,
                },
                {
                    path: 'syncdb',
                    element: <Syncdb />,
                },
                {
                    path: 'mockapi',
                    element: <Mockapi />
                },
                {
                    path: 'syncswagger',
                    element: <Syncswagger />,
                },
                {
                    path: 'syncmockapi',
                    element: <Syncmock />
                },
                {
                    path: 'info/:id',
                    element: <Info />
                },
                {
                    path: 'infoswagger/:id',
                    element: <Infoswagger />
                }
            ],
        },
    ]);
  return (
    <div>
       <RouterProvider router={router} /> 
    </div>
  )
}

export default App