import { useState } from "react"
import style from "./register.module.css"
export default function Register() {
    var [change,setchange]=useState(true)
    return (
        <>
            <div className={style.contain}>
                <div className={style.box}>
                    <div className={style.logo}>

                    </div>
                    <h3>Already a member? <a href="">Sign in</a></h3>
                </div>
                <div className={style.box2}>
                    <div className={style.formpage}>

                        <h2>Create an account</h2>
                        <div className="radio">
                            <span><input type="radio" value="Personal account" name="account" onClick={()=>setchange(true)}/>Personal account</span> &nbsp;
                            <span><input type="radio" value="Business account" name="account" onClick={()=>setchange(false)}/>Business account</span>
                        </div>
                        <div className={style.name}>
                            <p> <input type="text" placeholder="First name" /></p>
                            <p><input type="text" placeholder="last name" /></p>
                        </div>
                        <p><input type="email" placeholder="Email" /></p>
                        <p><input type="password" placeholder="Password" /></p>
                        <p>By clicking register,you agree that you have read and accept our <a href="">user <br />Agreement User Privacy Notice,Rules and Policies</a></p>
                        <button className="btn btn-primary" style={{ width: "400px", height: "40px", borderRadius: "15px" }}>Register</button>

                    </div>
                </div>
            </div>
        </>
    )
}