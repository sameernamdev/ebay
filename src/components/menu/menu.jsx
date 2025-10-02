import { Link } from "react-router-dom"
import style from "./style.module.css"
export default function Menu()
{
    var menudata=[
        {"title": "Parts & accesories"},
        {"title": "Clothing"},
        {"title": "Pre-loved luxury"},
        { "title": "Sneaker"},
        {"title": "Watches"},
        {"title": "Jackets"},
        {"title": "Perfumes"},
    ]
    return(
        <>
        <div className={style.menu}>
        <ul>
             {menudata.map((item,index)=><Link to="/shop" state={item.title} style={{textDecoration:"none",color:"black"}}><li key={index}>{Object.values(item)}</li></Link> )
             }
         </ul>

        </div>
        </>
    )
}