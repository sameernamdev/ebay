import CATE from "../components/categories/cate"
import Menu from "../components/menu/menu";
import NAV from "../components/nav/nav";
import Slider from "../components/slider/slider";
import Deals from "../components/today deals/deal";


export default function Home()
{
    return(
        <>
        <div className="containers" >
               <NAV/> 
               <Menu/>
               <Slider/>
               <CATE/>
               <Deals/>
        </div>
        </>
    )
}