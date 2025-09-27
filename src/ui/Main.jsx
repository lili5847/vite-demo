import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import Home from "../page/Home"
import Shop from "../page/Shop"
import Nav2 from "./Nav2"
import Footer from "./Footer"

export default function Main() {
  return (
    <>
      <Router>
        <Nav2/>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/shop" element={<Shop/>}/>
        </Routes>
        <Footer/>
      </Router>
    </>
  )
}
