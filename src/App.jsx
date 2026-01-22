import React from 'react'
import "@fortawesome/fontawesome-free/css/all.min.css";
import Header from './components/Header.jsx'
import "@fontsource/poppins";
import "@fontsource/poppins/600.css"
import Main from './components/Main.jsx';
import Footer from './components/Footer.jsx';
const App = () => {
  return (
    <div>
      <section className='fixed top-0 left-0 right-0 z-10'>
        <Header />
      </section>
      
        <Main />
        <Footer />
    </div>
  )
}

export default App