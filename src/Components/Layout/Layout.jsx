import React from 'react'
// import Navbar from './../Navbar/Navbar';
// import Footer from '../Footer/Footer';

const Layout = ({ children }) => {
    return (
        // col-8 mx-auto border border-danger
        <div className=' container-fluid'>
            <Navbar />
            {children}
            <Footer />
        </div>
    )
}

export default Layout