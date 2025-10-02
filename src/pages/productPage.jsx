import { useLocation } from "react-router-dom";
import NAV from "../components/nav/nav";
import style from "./productpage.module.css"
import { useContext, useState } from "react";
import { Content } from "../App";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import BigImage from "../components/bigImage";
import Addtofav from "../components/Favproduct/addtofav";
export default function ProductPage(props) {



    var { cart, setCart,fav,setFav } = useContext(Content)
    var { state } = useLocation()


    var [img,setImg]=useState(0)


    var [box,setBox]=useState(false)
    
    var size = ["SM", "M", "L", "XL", "XXL"]

    var Crt = () => {
        var temp = [...cart]
        temp.push(state)
        setCart(temp)
        toast(<h3>"🛍️ Product is added!"</h3>)

    }
   var heart={
    "position":"absolute",
    "top":"100px",
    "right":"100px",
    "color":"red"
   } 
    
    return (
        
        <>
           
            <NAV />
            <div className={style.contain}>
            {(box?null:<ion-icon name="expand-sharp"  onClick={()=>setBox(true)}></ion-icon>)}
                <div className={style.imgBox}>
                    <div className={style.b1}>
                        <img src={Object.keys(state.product_images[0])} onClick={()=>setImg(0)} alt="" />
                        
                    </div>
                    <div className={style.b2} >
                        <img src={Object.keys(state.product_images[1])} onClick={()=>setImg(1)}   alt="" />


                    </div>

                </div>
                <div className={style.badabox}>
                    <div className={style.box1}>
                        
                        <div className="carousel slide" data-bs-ride="carousel" data-bs-interval="1000">
                            <div className="carousel-inner">
                                {state.product_images.map((item, index) =>
                                    <div key={index} className={(index == img) ? ['carousel-item', 'active'].join(' ') : "carousel-item"} >
                                       
                                        <img src={Object.keys(item)[0]} alt="" />
                                        
                                    </div>)}

                            </div>
                        </div>

                    </div>

                    <div className={style.box2}>
                        <div className={style.details}>
                            <h2> {state.product_name} </h2>
                            <h3>Price: {state.price}</h3>
                            <h3>{state.details}</h3>
                        </div>
                        <div className={style.size}>
                            <h3>SIZE</h3>
                            <div className={style.size1}>
                                {size.map((item, index) =>
                                    <div key={index} style={{ "border": "2px solid white", "width": "70px", "padding": "10px 20px", "fontSize": "20px" }}>{item}</div>
                                )}
                            </div>
                            <div className={style.btn}>
                                <button onClick={Crt}>Add to Cart</button>
                                <button>Buy now</button>
                            </div>
                        </div>
                    </div>
                </div>
                <ToastContainer
                    position="bottom-left"
                    theme="dark"
                    closeOnClick={true}
                    closeButton={false}
                    draggable
                />
            </div>
            {box?<BigImage box={box} setBox={setBox} img={Object.keys(state.product_images[img])}/>:null}
        </>
    )
}