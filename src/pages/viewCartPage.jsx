
import style from "./Viewcartpage.module.css"
export default function ViewCartpage(props) {
    return (<>
        <div className={style.box}>
            <div className={style.imagebox}>
                <img src={Object.keys(props.item.product_images[0])} alt="" />
            </div>
            <div className={style.details}>
                <p>{props.item.product_name}</p>
                <p>You pay ₹<b>{props.item.price}</b></p>
                
            </div>
            <div className={style.btnbox}>
                <div className="bt">
                    <button className="btn btn-outline-info">

                        <ion-icon name="trash-sharp" style={{"color":"black", "fontSize": "20px" }}></ion-icon>
                    </button>
                    <button className="btn ">1</button>
                    <button className="btn btn-outline-info">
                        <ion-icon name="bag-add-sharp" style={{ "color":"black", "fontSize": "20px" }}></ion-icon>
                    </button>
                </div>
                <button className="btn btn-outline-danger">Delete X</button>
            </div>
        </div>
    </>)
}