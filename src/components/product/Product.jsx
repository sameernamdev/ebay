import { Link } from "react-router-dom"
import style from "./Product.module.css"
import { useContext } from "react"
import { Content } from "../../App"
import { data } from "../data/data"
export default function Product(props) {
   
var{fav,setFav,cart,setCart}=useContext(Content)
var addFav=(data)=>{
    var temp=[...fav]
    temp.push(data)
    setFav(temp)
}
var addCart=(data)=>{
    var temp=[...cart]
    temp.push(data)
    setCart(temp)
}
    return (
        <>
            <div className={style.box}>
                <div className={style.box1}>
                    {/* {props.data.product_images.map((item, index) => 
                        <div className={style.productImage} key={index} style={{"backgroundImage": "url('" + Object.keys(item) + "')" }}>
                          
                    </div>)} */}
                    <div className="carousel slide" id={["slider", props.id].join('')}>
                        <div className="carousel-inner">
                            {props.data.product_images.map((item, index) =>
                                <div className={(index == 0) ? ['carousel-item', 'active'].join(' ') : "carousel-item"} >
                                    <Link to="/productPage" state={props.data}>
                                        <img src={Object.keys(item)} className=" d-block" style={{ "height": "260px", "width": "248px", }} />
                                    </Link>
                                </div>
                            )}
                        </div>
                        {/* <button className="btn btn-secondary carousel-control-next mt-2" data-bs-target={["#slider", props.id].join('')} data-bs-slide="next" style={{ "height": "20px" }} >
                            <span className="carousel-control-next-icon"></span>
                        </button> */}


                        <div class="carousel-indicators">
                            <button type="button" data-bs-target={["#slider", props.id].join('')} data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                            <button type="button" data-bs-target={["#slider", props.id].join('')} data-bs-slide-to="1" aria-label="Slide 2"></button>
                        </div>
                    </div>


                </div>
                <h5>{props.data.product_name}  
                <ion-icon name="heart" onClick={()=>addFav(props.data)} ></ion-icon> 
                 <ion-icon name="cart-outline" style={{"marginTop":"32px","color":"blue"}} onClick={()=>addCart(props.data)}></ion-icon>  </h5>
                <h5 style={{"fontWeight":"bold"}}>₹{props.data.price}</h5>
                <p>{props.data.details}</p>


            </div>
        </>
    )
}