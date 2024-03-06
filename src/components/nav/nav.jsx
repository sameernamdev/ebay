import { useContext, useState } from "react"
import style from "./style.module.css"
import { Link } from "react-router-dom"
import { Content } from "../../App"
import ViewCart from "./ViewCart"

export default function NAV() {
    var [search, setSearch] = useState("")
    var[list,setList]=useState([])
        var [ v,setV]=useState(false)
    var { kundli, setKundli } = useContext(Content)

        var View=()=>{

                setV(!v)
                  console.log("Asdf")


        }






    var filterHandler = () => {
        
        console.clear()
        var temp=[]
        var categories = Object.keys(kundli)
        categories.forEach((item, index) => {
            kundli[item].forEach((x, index) => {
                if (x.product_name.toLowerCase().includes(search)) {
                    temp.push(x)
                }
            })
        })
        setList(temp)

    }
    return (
        <>
           
            <div className={style.contain}>
           {<ViewCart data={v} view={View} />} 
                <div className={style.box1}>
                    <span>HI! <a href="">Sign in</a> or <a href="">Register</a></span>
                    <span>Daily Deals</span>
                    <span>Help & Contact</span>
                </div>
                <div className={style.box2}>
                    <span>Sell</span>
                    <span>Watchlist</span>
                    <span>eBay</span>
                    <ion-icon name="notifications-outline"></ion-icon>
                    <Link to="/cart"><ion-icon name="cart-outline"></ion-icon></Link>
                </div>
            </div>

            <div className={style.nav}>
                <div className={style.logo}>
                    {/* <img src="./../../../public/img/logo.png" alt="" /> */}
                </div>
                <div className={style.shop}>
                    <p>Shop By</p>
                    <span>category</span>
                </div>
                <div className={style.search}>
                    <input type="search" placeholder="Search for anything" onChange={(e) => { setSearch(e.target.value); filterHandler(); }} />
                     {(search.length>0)?
                     <div className={style.searchbox}>
                                {list.map((item,index)=> 
                                    <Link to="productPage" state={item} style={{"textDecoration":"none","color":"black"}}><p className={style.link}>
                                        <img src={Object.keys(item.product_images[0])[0]} style={{"width":"40px"}} alt="" /> 
                                        {item.product_name}

                                    </p></Link>
                                      
                                )}

                     </div>:null}
                    <div class="btn-group">
                        <button type="button" class="btn btn-danger dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                            All category
                        </button>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="#">Action</a></li>
                            <li><a class="dropdown-item" href="#">Another action</a></li>
                            <li><a class="dropdown-item" href="#">Something else here</a></li>
                            <li><a class="dropdown-item" href="#">Separated link</a></li>
                        </ul>
                    </div>
                    <div className="btn">
                        <button className="btn btn-outline-warning  btn-lg" style={{height:"47px",width:"130px"}} onClick={View} >Veiw Cart</button>
                    </div>
                    <span>Advanced</span>
                </div>
            </div>
                       
        </>
    )
}