export default function BigImage(props)
{
    console.log(props.img)
    var style={
        "display":"flex",
        "position":"absolute",
        "left":"20%",
        "top":"0%",
        "backgroundImage":"url("+props.img+")",
        "backgroundSize":"100% 100%",
        "width":"50%",
        "height":"100vh",
        // "border":"2px solid red",
        "cursor":"pointer",
        "boxShadow":"0px 10px 5px 5px black"
    }
    return(
        <>
        <div className="box" style={style}>
          
            <h4 style={{"textAlign":"right", width:"100%",padding:"10px",zIndex:"999" }}
            
            ><ion-icon name="close-outline" onClick={()=>props.setBox(!props.box)}></ion-icon> </h4>
        </div>
        </>
    )
}