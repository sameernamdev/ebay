import { useState } from "react"
import style from "./style.module.css"
export default function  Slider()
{
    var img=["img/img1.jpg","img/img2.jpg","img/img3.webp"]
    var [index,setindex]=useState(0)
    var prev=()=>{
        if(index==0){
          index=3
        }
            setindex(--index)
    }
    var next=()=>{
        if(index==2){
          index=-1
        }
            setindex(++index)
    }
    return(
        <>
            <div className={style.slider}>
               <img src={img[index]} />
               <button className={style.prev} onClick={prev}><ion-icon name="arrow-back-circle"></ion-icon></button>
               <button className={style.next} onClick={next}><ion-icon name="arrow-forward-circle"></ion-icon></button>
            </div>
        </>
    )
}