import React from 'react'
import Header from '../components/Header/header'
import Routers from '../Routes/Routers'
import Footer from '../components/Footer/Footer'


const Layout = () => {
  return (
    <>
        <Header/>
        <main>
            <Routers/>
        </main>
        <Footer/>
    </>
  )
}

export default Layout