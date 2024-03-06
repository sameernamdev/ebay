import {useRef} from "react"
export default function Thursday()
{
    var inputRef=useRef({"current":null})           //create a reference variable
    var done=()=>{
        inputRef.current.style.backgroundColor="blue"
        inputRef.current.style.width="400px"
        inputRef.current.style.height="400px"
        inputRef.current.style.border="2px solid red"
    }

    return(
        <>
            <div className="box" ref={inputRef} style={{"backgroundColor":"orange"}}></div>
            <button onClick={done}>Click Me</button>
        </>
    )
}