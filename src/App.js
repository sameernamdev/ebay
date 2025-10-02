import { BrowserRouter, Route, Routes } from "react-router-dom";
import Deals from "./components/today deals/deal";
import Home from "./pages/home";
import ProductPage from "./pages/productPage";
import Shop from "./pages/shop";

import { createContext, useState } from "react";
import Cart from "./pages/CartPage";
import BigImage from "./components/bigImage";
import Addtofav from "./components/Favproduct/addtofav";
import { Clothing, Jackets, Perfumes, Sneaker, Watches } from "./components/data/data";
import ViewCartpage from "./pages/viewCartPage";
import Register from "./components/Register/register";
import Login from "./components/login/login";

export var Content = createContext()
export default function App() {
  var [subTotal, setSubTotal] = useState(0)
  var [cart, setCart] = useState([])//ye wo list hai hum purchase kar rahe hai
  var [fav, setFav] = useState([])//ye wo list hai jo hume pasand hai, but xyz reason ki chalte purchase nahi kar pa rahe hai
  // var [kundli,setKundli]=useState({"Clothing":Clothing,"Sneaker":Sneaker,"Jackets":Jackets,"Perfumes":Perfumes,"Watches":Watches})      
  var [kundli,setKundli]=useState({"Sneaker":Sneaker,"Jackets":Jackets,"Perfumes":Perfumes,"Watches":Watches})      
  return (      
    
    <>
     
      <BrowserRouter>

        <Content.Provider value={{subTotal, setSubTotal, cart, setCart ,fav,setFav,kundli,setKundli}}>
          
          <Routes>
          {/* <Route path="login" element={<Login/>}/> */}
          {/* <Route path="*" element={<Login/>}/> */}
            <Route path="home" element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="productPage" element={<ProductPage />} />
            <Route path="cart" element={<Cart />} />
            <Route path="*" element={<Home />} />
            <Route path="fav" element={ <Addtofav/> }/>
            <Route path="register" element={<Register/>}/>
            {/* <Route path="view" element={<ViewCartpage/>}/> */}
          </Routes>
        </Content.Provider>
      </BrowserRouter>

      {/* <BigImage img="https://i.ebayimg.com/images/g/BLQAAOSw~hFkH3fS/s-l1600.png"/> */}

    </>
  )
}