import Footer from "./component/Footer"
import HeroSection from "./component/HeroSection"
import Navbar from "./component/Navbar"
import Product from "./component/Product"
import Adidas from "./page/Adidas"
import Yourbag from "./page/Yourbag"
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom'

const App = () => {

 return(
  <>
  
 <BrowserRouter>
  <Navbar />

  <Routes>
    <Route path="/" element={<HeroSection/> } />
    <Route path='/yourbag' element={<Yourbag/>} />
    <Route path='/Adidas' element={<Adidas/>} />
  </Routes>

  <Footer />
 </BrowserRouter>
  </>
 )
  
 
  
}

export default App
