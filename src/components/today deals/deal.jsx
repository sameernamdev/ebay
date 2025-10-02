import { useState } from "react"
import style from "./deal.module.css"
export default function Deals() {
    var deal = [
        { "name": "product1", "img": "img/deals.webp" }, 
    { "name": "product2", "img": "img/deal2.webp" }, 
    { "name": "product3", "img": "img/deal3.webp" }, 
    { "name": "product4", "img": "img/deal4.webp" }, 
    { "name": "product5", "img": "img/deal5.webp" }, 
    { "name": "product6", "img": "img/deal6.webp" }, 
    { "name": "product7", "img": "img/deal7.webp" }, 
    { "name": "product8", "img": "img/deal8.webp" }, 
    { "name": "product9", "img": "img/deal9.webp" }, 
    { "name": "product10", "img": "img/deal10.webp" },
     { "name": "product11", "img": "img/deal11.webp" },
     { "name": "product12", "img": "img/deal12.webp" },
     { "name": "product13", "img": "img/deal13.webp" },
     { "name": "product14", "img": "img/deal16.webp" },
     { "name": "product15", "img": "img/deal17.webp" },
     { "name": "product16", "img": "img/deal18.webp" },
     { "name": "product17", "img": "img/deal18.webp" },
    ]
    var [pos, setPos] = useState(0)
    return (
        <>
            <h1 className="display-1">Today's Deals – All With Free Shipping</h1>
            <div className={style.box}>
                <div className={style.box2}>
                {deal.map((item, index) => <>
                 <div>   <img src={deal[pos].img} /><p>{deal[pos].name}</p></div>
                 <div>   <img src={deal[pos+1].img} /><p>{deal[pos+1].name}</p>{console.log(pos)}</div>
                 <div>   <img src={deal[pos+2].img} /><p>{deal[pos+2].name}</p></div>
                 <div>   <img src={deal[pos+3].img} /><p>{deal[pos+3].name}</p></div>   
                 <div>   <img src={deal[pos+4].img} /><p>{deal[pos+4].name}</p></div>   
                    </>)}
                    {console.log(deal.length)}
                    </div>{console.log(deal.length)}
                    <button className={style.prev} onClick={(pos>=1)?()=>setPos(pos-1):null} ><ion-icon name="chevron-back-circle-outline"></ion-icon></button>
                    <button className={style.next}  onClick={(pos<12)?()=>setPos(pos+1):null}><ion-icon name="chevron-forward-circle-outline"></ion-icon></button>

            </div>
        </>
    )
}