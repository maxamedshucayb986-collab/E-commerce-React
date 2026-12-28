import Header from "./components/Header"
import Home from "./pages/Home"
import About from "./pages/About"
import Product from "./pages/Product"
import ProductDetail from "./pages/ProductDetail"
import Contact from "./pages/Contact"
import Footer from "./components/Footer"
import Data from "./Data"
import { Routes , Route } from "react-router-dom"

function App() {
  return<>
  <Header/>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/product" element={<Product Data={Data} />} />
    <Route path="/product/:id" element={<ProductDetail />}/>
    <Route path="/contact" element={<Contact />} />
  </Routes>
  <Footer />
  </>
}
export default App