import { Link } from "react-router-dom"
import CARD from "./card"
import style from "./style.module.css"


export default function CATE() {

     var card = [
        { "pic": "img/card1.jpg", "title": "Parts & accesories" },
        { "pic": "img/cloth4.webp", "title": "Clothing" },
        { "pic": "img/card3.jpg", "title": "Pre-loved luxery" },
        { "pic": "img/card4.jpg", "title": "Sneaker" },
        { "pic": "img/card5.jpg", "title": "Watches" },
        { "pic": "img/jacket.jpg", "title": "Jackets" },
        { "pic": "img/perfume2.avif", "title": "Perfumes" },
    ]

    // var category=new Set()
    // var [data,setData]=useState([])
    // function getCategories()
    // {
    //         var temp=[]
    //         card.forEach((item)=>category.add(item.category))
    //         category.forEach((item)=>temp.push(item))
    //         setData(temp)
    // }

    // useEffect(()=>{
    //     getCategories()
    // },[])

    return (
        <>
            <div className={style.box1}>
                <div className="head">
                    <h2>Explore Popular Categories</h2>
                </div>
                <div className="see">
                    <h3>see all</h3>
                </div>
            </div>
            <div className={style.box2}>
                {card.map((item, index) => <Link to="/shop" state={item.title} style={{textDecoration:"none"}}><CARD img={item.pic} title={item.title} /></Link>)}



            </div>
        </>
    )
}