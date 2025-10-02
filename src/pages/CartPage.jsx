import { useContext, useEffect, useState } from "react";
import NAV from "../components/nav/nav";
import style from "./CartPage.module.css"
import { Content } from "../App";
import Addtofav from "../components/Favproduct/addtofav";
import Checkout from "./viewCartPage";
import Register from "../components/Register/register";

export default function Cart() {
    console.log(subTotal)
    var { cart, setCart } = useContext(Content)
    var [subTotal, setSubTotal] = useState(0)
    useEffect(() => {
        var total = 0
        cart.forEach(item => {
            total = parseInt(total) + parseInt(item.price) * parseInt(item.qt)
            console.log(total)
        });
        setSubTotal(total)
    }, [cart])
    var remove = ((index) => {
        var temp = [...cart]
        temp.splice(index, 1)
        setCart(temp)
    })
    var increment = ((index) => {
        var temp = [...cart]
        temp[index].qt += 1
        setCart(temp)
    })
    var decrement = ((index) => {
        var temp = [...cart]
        temp[index].qt -= 1
        if (temp[index].qt == 0) {
            temp.splice(index, 1)
        }
        setCart(temp)
    })
    var [count, setcount] = useState(0)
   
    return (
        <>

        
            <NAV />

            {/* <h1 align="center">Cart {"Rs."+subTotal}</h1> */}
            <div className="container mt-5">
                <div className="row">
                    <div className="col-7 ">
                        <table className="table table-striped table-hover">
                            <thead className="table-dark">
                                <tr>
                                    <th>Remove</th>
                                    <th>Product Image</th>
                                    <th>Product Name</th>
                                    <th>Product Price</th>
                                    <th>Quantity</th>
                                </tr>
                            </thead>
                            <tbody >
                                {cart.map((item, index) => <tr>
                                    <td valign="middle" onClick={() => remove(index)}><ion-icon name="close-outline"></ion-icon></td>
                                    <td align="center">
                                        <img src={Object.keys(item.product_images[0])[0]} style={{ "width": "100px" }} />
                                    </td>
                                    <td valign="middle">{item.product_name}</td>
                                    <td valign="middle">{item.price}</td>
                                    <td valign="middle">

                                        <div className="btn-group">
                                            <button className="btn btn-primary" onClick={() => decrement(index)}>
                                                {(item.qt == "1") ?
                                                    <ion-icon name="trash" style={{ "fontSize": "16px" }}></ion-icon>
                                                    :
                                                    <ion-icon name="bag-remove" style={{ "fontSize": "16px" }}></ion-icon>
                                                }
                                            </button>
                                            <button className="btn">{item.qt}</button>
                                            <button className="btn btn-primary" onClick={() => increment(index)}>
                                                <ion-icon name="bag-add" style={{ "color": "white", "fontSize": "16px" }}></ion-icon>
                                            </button>

                                        </div>
                                    </td>
                                </tr>)}
                            </tbody>
                        </table>
                    </div>
                    <div className="col-4">
                        <div className={style.total}>
                            <table className="table">
                                <thead className="table-dark">
                                    <tr>
                                        <th>Product Quantity</th>
                                        <th>total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><h5>item ({cart.length})</h5></td>
                                        <td><h3>{"Rs." + subTotal}</h3></td>
                                    </tr>
                                </tbody>
                            </table>
                            <button className="btn btn-primary" style={{ "height": "50px", "width": "420px", "borderRadius": "30px", "fontSize": "20px" }} >   <a href="/register" style={{color:"white",textDecoration:"none",fontSize:"20px"}}>Go to checkout</a></button>
                        </div>

                    </div>
                </div>

                <Addtofav />
            </div>
        </>
    )
}