import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import "./App.css"
import Nav from "./component/Nav"
import Pizza from "./pages/Pizza"
import Pasta from "./pages/Pasta"
import Dessert from "./pages/Dessert"
import Drinks from "./pages/Drinks"
import Sauces from "./pages/Sauces"
import Sides from "./pages/Sides"

function App() {
  return (
  <>
    <Nav/>
      <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/pizza" element={<Pizza/>}/>
          <Route path="/pasta" element={<Pasta/>}/>
          <Route path="/dessert" element={<Dessert/>}/>
          <Route path="/drinks" element={<Drinks/>}/>
          <Route path="/sauces" element={<Sauces/>}/>
          <Route path="/sides" element={<Sides/>}/>
          {/* <Route path="/pizza/:id" element={<Pizza/>}/>
          <Route path="/pasta/:id" element={<Pasta/>}/>
          <Route path="/dessert/:id" element={<Dessert/>}/>
          <Route path="/drinks/:id" element={<Drinks/>}/>
          <Route path="/sauces/:id" element={<Sauces/>}/>
          <Route path="/sides/:id" element={<Sides/>}/> */}
      </Routes>
  </>
  )
}

export default App
