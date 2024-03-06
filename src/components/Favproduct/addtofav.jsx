import { Link, useLocation } from "react-router-dom";
import NAV from "../nav/nav";
import style from "./fav.module.css"
import { useContext, useState } from "react"
import { Content } from "../../App";
export default function Addtofav()
{
    var {fav,setFav}=useContext(Content)
  
    var [pos, setPos] = useState(0)
    return(
        <>

               
        <h1 className="display-3" >Your Favourites   <ion-icon name="heart" style={{"color":"red","cursor":"pointer"}}></ion-icon>   </h1>
            <div className={style.box}>
                <div className={style.box2}>
                    {fav.map((item, index) => <>
                        <Link to="/productPage" state={item}><img src={Object.keys(item.product_images[0])} alt="" /></Link>
                    </>)}
                    
                    </div>
                    <button className={style.prev} onClick={(pos>1)?()=>setPos(pos-1):null} ><ion-icon name="chevron-back-circle-outline"></ion-icon></button>
                    <button className={style.next}  onClick={(pos<12)?()=>setPos(pos+1):null}><ion-icon name="chevron-forward-circle-outline"></ion-icon></button>

            </div>
        </>
    )
}