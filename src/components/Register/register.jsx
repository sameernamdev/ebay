import { useState } from "react"
import style from "./register.module.css"
export default function Register() {
    var [change, setchange] = useState(true)
    var [nameError, setNameError] = useState("")
    var [LastnameError, setNameError2] = useState("")
    var [emailError, setNameError3] = useState("")
    var [passwordError, setNameError4] = useState("")
    var [checkBox,setCheckBox]=useState(false)
    var nameValidate = (e) => {
        if (!e.target.value) {
            setNameError(e.target.title + " required*")


        }
        else if (e.target.value.length < 4) {
            setNameError(e.target.title + " must have atleat 4 letters")
        }
        else {
            setNameError("")
        }
    }

    var LastnameValidate = (e) => {
        if (!e.target.value) {
            setNameError2(e.target.title + " required*")


        }
        else if (e.target.value.length < 4) {
            setNameError2(e.target.title + " must have atleat 4 letters")
        }
        else {
            setNameError2("")
        }
    }

    var EmailValidate = (e) => {
        if (!e.target.value) {
            setNameError3(e.target.title + " required*")


        }
        else if (e.target.value.length < 4) {
            setNameError3(e.target.title + " must have atleat 4 letters")
        }
        else {
            setNameError3("")
        }
    }


    var PasswordValidate = (e) => {
        if (!e.target.value) {
            setNameError4(e.target.title + " required*")


        }
        else if (e.target.value.length < 4) {
            setNameError4(e.target.title + " must contain  special character*")
        }
        else {
            setNameError4("")
        }
    }


    var clearPersonalError = () => {
        setchange(true)
        setNameError("")
        setNameError2("")
        setNameError3("")
        setNameError4("")
    }
    var clearBusinessError = () => {
        setchange(false)
        setNameError("")
        setNameError2("")
        setNameError3("")
        setNameError4("")
    }
    return (
        <>
            <div className={style.contain}>
                <div className={style.box}>
                    <div className={style.logo}>

                    </div>
                    <h3>Already a member? <a href="">Sign in</a></h3>
                </div>
                <div className={style.box2}>
                    {(change) ?
                        <div className={style.formpage}>

                            <h2 style={{ fontSize: "40px", fontWeight: "bolder" }}>Create an account</h2>
                            <div className="radio">

                                <span><input type="radio" value="Personal account" name="account" onClick={clearPersonalError} />Personal account</span> &nbsp;

                                <span><input type="radio" value="Business account" name="account" onClick={clearBusinessError} />Business account</span>

                            </div>
                            <div className={style.name}>
                                <p> <input type="text" placeholder="First name" onBlur={nameValidate} title="First Name" /><br /> <span style={{ color: "red" }}>{nameError}</span></p>
                                <p><input type="text" placeholder="last name" onBlur={LastnameValidate} title="Last Name" /><br /><span style={{ color: "red" }}>{LastnameError}</span></p>
                            </div>
                            <p><input type="email" placeholder="Email" onBlur={EmailValidate} title="email" /><br /><span style={{ color: "red" }}>{emailError}</span></p>
                            <p><input type="password" placeholder="Password" onBlur={PasswordValidate} title="password" /><br /><span style={{ color: "red" }}>{passwordError}</span></p>
                            <p>By clicking register,you agree that you have read and accept our <a href="">user <br />Agreement User Privacy Notice,Rules and Policies</a></p>
                            <button className="btn btn-primary" style={{ width: "400px", height: "40px", borderRadius: "15px" }}>Register</button>
                            &copy; All Rights are reserved to Sunny Institute
                        </div>

                        :


                        <div className={style.formpage}>

                            <h2 style={{ fontSize: "40px", fontWeight: "bolder" }}>Create an account</h2>

                            <div className="radio">
                                <span><input type="radio" value="Personal account" name="account" onClick={() => setchange(true)} />Personal account</span> &nbsp;
                                <span><input type="radio" value="Business account" name="account" onClick={() => setchange(false)} />Business account</span>
                            </div>
                            <div className={style.name}>
                                <p> <input type="text" placeholder="Business name" onBlur={nameValidate} title="First Name" style={{ width: "350px" }} /><br /> <span style={{ color: "red" }}>{nameError}</span></p>
                            </div>
                            <p><input type="email" placeholder="Business Email" onBlur={EmailValidate} title="email" /><br /> <span style={{ color: "red" }}>{emailError}</span></p>
                            <p><input type="password" placeholder="Password" onBlur={PasswordValidate} title="password" /><br /> <span style={{ color: "red" }}>{passwordError}</span></p>
                            <p><input type="text" placeholder="Business location" style={{ width: "350px" }} /></p>
                            <h5><input className="checkbox" type="checkbox" onClick={()=>setCheckBox(true)}/> I only want to buy on eBay. I don't want to sell.</h5>
                            <p>By Creating an account, you agree to our <a href=""> User Agreement</a> and acknowledge <br /> reading our <a href="">User Privacy Notice.</a></p>
                            {(checkBox) ?
                                <button className="btn btn-primary" style={{ width: "400px", height: "40px", borderRadius: "15px" }}>Register</button>
                                :
                                <button disabled className="btn btn-primary" style={{ width: "400px", height: "40px", borderRadius: "15px" }}>Register</button>
                            }


                                & copy; All Rights are reserved to Sunny Institute

                        </div>
                    }


                </div>
            </div>
        </>
    )
}