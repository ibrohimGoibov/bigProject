import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import '../App.css'
const Layout = () => {
  return (
    <div className='bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700'>
        <ul style={{display: 'flex', gap: '20px'}}>
                <Link to={"/"}>
            <button className='buttt' style={{padding: '10px 20px', border: 'none',backgroundColor: 'black', color: 'white'}}>
                Home
            </button>
                </Link>
                <Link to={"/syncswagger"}>
            <button className='buttt' style={{padding: '10px 20px', border: 'none',backgroundColor: 'black', color: 'white'}}>
                SyncSwagger
            </button>
                </Link>
                <Link to={"/swagger"}>
            <button className='buttt' style={{padding: '10px 20px', border: 'none',backgroundColor: 'black', color: 'white'}}>
                Swagger
            </button>
                </Link>
                <Link to={"/syncdb"}>
            <button className='buttt' style={{padding: '10px 20px', border: 'none',backgroundColor: 'black', color: 'white'}}>
                SyncDbjson
            </button>
                </Link>
                <Link to={"/dbjson"}>
            <button className='buttt' style={{padding: '10px 20px', border: 'none',backgroundColor: 'black', color: 'white'}}>
                Db.json
            </button>
                </Link>
                <Link to={"/syncmockapi"}>
            <button className='buttt' style={{padding: '10px 20px', border: 'none',backgroundColor: 'black', color: 'white'}}>
                SyncMockApi
            </button>
                </Link>
                <Link to={"/mockapi"}>
            <button className='buttt' style={{padding: '10px 20px', border: 'none',backgroundColor: 'black', color: 'white'}}>
                MockApi
            </button>
                </Link>
        </ul>
        <div>
            <Outlet />
        </div>
    </div>
  )
}

export default Layout