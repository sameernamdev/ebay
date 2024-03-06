import style from "./style.module.css"
import { data } from "../data/data"
export default function Menu()
{
    return(
        <>
        <div className={style.menu}>
        <ul>
             {Object.keys(data).map((item,index)=><li key={index}>{item}</li>)}
         </ul>

        </div>
        </>
    )
}