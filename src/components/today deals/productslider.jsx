import { useState } from "react"
import style from "./productslider.module.css"
export default function Productslider(props) {

    var [pos, setPos] = useState(0)
    return (
        <>
            <h1>Today's Deals – All With Free Shipping</h1>
            <div className={style.box}>
                <div className={style.box2}>

                    <div>   <img src={props[pos].img} /><p>{props[pos].brand}</p></div>
                    <div>   <img src={props[pos + 1].img} /><p>{props[pos + 1].brand}</p>{console.log(pos)}</div>
                    <div>   <img src={props[pos + 2].img} /><p>{props[pos + 2].brand}</p></div>
                    <div>   <img src={props[pos + 3].img} /><p>{props[pos + 3].brand}</p></div>
                    <div>   <img src={props[pos + 4].img} /><p>{props[pos + 4].brand}</p></div>


                </div>
                <button className={style.prev} onClick={(pos > 1) ? () => setPos(pos - 1) : null} ><ion-icon name="chevron-back-circle-outline"></ion-icon></button>
                <button className={style.next} onClick={(pos < 12) ? () => setPos(pos + 1) : null}><ion-icon name="chevron-forward-circle-outline"></ion-icon></button>

            </div>
        </>
    )
}