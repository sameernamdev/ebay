import { useContext, useState } from "react"
import style from "./View.module.css"
import { Content } from "../../App"
import ViewCartpage from "../../pages/viewCartPage"
export default function ViewCart(props) {
    var { cart, setCart,fav } = useContext(Content)
    var [change, setChange] = useState(0)
    return (<>
        <div className={[style.View, (!props.data) ? style.Handview1 : style.View].join(' ')}>

            <div className={style.btnBox}>
                <button className="btn btn-outline-primary btn-lg" onClick={() => setChange(0)}>
                    <ion-icon name="cart-outline"></ion-icon>

                </button>
                <button className="btn btn-outline-danger btn-lg" onClick={() => setChange(1)}>
                    <ion-icon name="heart-outline"></ion-icon>
                </button>
            </div>


            <div className={style.box1}>
                {(change==0)?
                <h2 align="center">Cart</h2>
                :
                <h2 align="center">My favourites</h2>
                 }
               {(change==0)? 
                cart.map((item, index) =>

                <ViewCartpage item={item}/>
                    // <div style={{ display: "flex", alignItems: "center", justifyContent: "space-evenly", border: "1px solid black", marginBottom: "8px",boxShadow:"1px 1px 2px 0px" }}>
                    //     <img src={Object.keys(item.product_images[0])} alt="" style={{ width: "60px" }} />
                    //     <p>{item.product_name}</p>
                    //     <p>₹ {item.price}</p>
                        
                    //     <p>{item.qt}</p>
                    //     {/* <p>{item.qt}</p> */}
                    // </div>
                )
                :
                fav.map((item,index)=>
                <ViewCartpage item={item}/>
                // <div style={{ display: "flex", alignItems: "center", justifyContent: "space-evenly", border: "1px solid black", marginBottom: "5px",boxShadow:"1px 1px 2px 0px" }}>
                //         <img src={Object.keys(item.product_images[0])} alt="" style={{ width: "60px" }} />
                //         <p>{item.product_name}</p>
                //         <p>₹ {item.price}</p>
                        
                //         {/* <p>{item.qt}</p> */}
                // </div>
                )
                }

            </div>
            

        </div>

    </>)
}