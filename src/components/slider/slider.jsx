import { useEffect, useState } from "react"
import style from "./style.module.css"
export default function Slider() {
    var img = ["img/img1.jpg", "img/img2.jpg", "img/img3.webp"]
    var [index, setindex] = useState(0)
    var[change,setChange]=useState(true)
    var prev = () => {
        if (index == 0) {
            index = 3
        }
        setindex(--index)
    }
    var next = () => {
        if (index == 2) {
            index = -1
        }
        setindex(++index)
    }
    var auto = () => {
        setTimeout(() => {
            if (index <2) {
                setindex(index + 1)
                console.log(index)
            }
            else {
                setindex(0);
            }
        }, 2000)
    }

    useEffect(() => {
        auto()  
    }, [(!change)?index:null])
    return (
        <>
            <div className={style.slider}>
                <img src={img[index]} />
                <button className={style.prev} onClick={prev}><ion-icon name="arrow-back-circle"></ion-icon></button>
                <button className={style.next} onClick={next}><ion-icon name="arrow-forward-circle"></ion-icon></button>
                {(change)?
                <button className={style.Pause} onClick={()=>setChange(false)} ><ion-icon name="pause-circle"  ></ion-icon></button>
                :
                <button className={style.Play} onClick={()=>setChange(true)}><ion-icon name="play-circle" ></ion-icon></button>
            }
            </div>
        </>
    )
}