import { useParams } from "react-router-dom";

export default function Bhopal()
{
    var x=useParams()
    console.log(x)
    return(
        <>
            <h1>Bhopal page</h1>
        </>
    );
}