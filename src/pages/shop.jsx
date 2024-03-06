import { Link, useLocation } from "react-router-dom";
import { Clothing,Jackets,Perfumes,Sneaker, Watches } from "../components/data/data";
import NAV from "../components/nav/nav";
import Product from "../components/product/Product";
import style from "./shop.module.css"
import { useContext, useEffect, useState } from "react";
import { Content } from "../App";
export default function Shop(props) {
    var{fav,setFav}=useContext(Content)
    var [kundli,setKundli]=useState({"Clothing":Clothing,"Sneaker":Sneaker,"Jackets":Jackets,"Perfumes":Perfumes,"Watches":Watches})
    var [data,setData]=useState([])
      var {state}=useLocation()
      
    useEffect(()=>{
        setData(kundli[state])
    },[data])
     
    
    return (
    
        <>
        
            <NAV />
            <div className={style.container}>

                <div className={style.col1}>

                </div>
                <div className={style.col2}>
                    <h1 >Featured</h1>
                    <div className={style.imagebox}>
                   
                    </div>
                    <div className={style.content}>
                        <a href="" style={{ "fontSize": "20px", "color": "black" }}>The StreetWear you need </a>
                        <h4>Statement Style verified By our experts</h4>

                    </div>
                    <div className={style.category1}>
                     {data.map((item,index)=>
                        <Product key={index} data={item} id={index}/>)}

                    </div> 
                   

                </div>
            </div>
        </>
    )
}