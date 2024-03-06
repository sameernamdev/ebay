
import { card } from "../data/data"
import style1 from "./style1.module.css"
export default function CARD(props) {
    return (
        <>
            <div className={style1.box}>
                <div className={style1.innerbox} >
                    <img src={props.img} style={{width:"150px",borderRadius:"80px"}} alt="" />
                    <h5 style={{color:"black",fontSize:"16px",textDecoration:"none",}}>{props.title}</h5>
                </div>
            </div>
        </>
    )
}