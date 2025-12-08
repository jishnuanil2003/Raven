import React, { useState } from 'react'
import logo from '../assets/logo.png'
import { NavLink } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate = useNavigate()
    const [mobile, setMobile] = useState()
    const [otp, setOtp] = useState(['', '', '', ''])
    const isMobile = mobile?.Length === 10
    const inputRefs = [React.useRef(null), React.useRef(null), React.useRef(null), React.useRef(null)];

    const handleLogin = async(e)=>{
        e.preventDefault()
        try {
            const res = await axios.post("http://127.0.0.1:8000/modules/api/users/verify-otp",{
            mobile,
            otp: FinalOtp
            })
            console.log(res.data)

            localStorage.setItem("acess_token", res.data.token.access);
            localStorage.setItem("refresh_token", res.data.token.refresh);

            navigate('/favourite')

        } catch (error) {
            
        }
    }
    const sendOtp = async (e) => {
        e.preventDefault()
        try {
            const res = await fetch("http://127.0.0.1:8000/modules/api/users/send-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mobile }),
        });
        const data = await res.json();
        console.log(data);
        } catch (error) {
            console.log("Error :",error)
        }
    };
    const handleOtpChange = (value, index) => {
        try {
            const newOtp = [...otp];
            newOtp[index] = value.toString();
            setOtp(newOtp);

            if (value && index < 3) {
                inputRefs[index + 1].current.focus();
            }
        } catch (error) {
            console.log(error);
        }
    };
    const FinalOtp = otp.join('')
    const isOtpComplete = otp.every((digit) => digit != '')
    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center p-10">
            <div className="w-full max-w-md flex flex-col items-center">

                {/* Logo */}
                <img
                    src={logo}
                    alt="Logo"
                    className="w-20 mb-6"
                />

                {/* Heading */}
                <h2 className="text-2xl font-bold mb-6">
                    Already a Member here? Login
                </h2>

                {/* Form */}
                <form className="space-y-5" onSubmit={handleLogin}>
                    {/* Phone Number */}
                    <div>
                        <label className="block mb-1 text-sm">Phone Number</label>
                        <div className="flex gap-4">
                            <input
                                type="number"
                                className="w-full px-3 py-2 bg-transparent border border-white rounded outline-none text-white"
                                onChange={(e) => setMobile(e.target.value)}
                            />
                            <button type='button' className={`bg-white px-4 py-2 text-black font-semibold rounded-md ${/^[0-9]{10}$/.test(mobile) ? 'cursor-pointer hover:bg-gray-300' : 'cursor-not-allowed opacity-50'}`} onClick={sendOtp}>generate</button>
                        </div>
                    </div>

                    {/* OTP */}
                    <div>
                        <label className="block mb-2 text-sm">Enter OTP</label>
                        <div className="grid grid-cols-4 gap-3">
                            <input
                                type="text"
                                maxLength="1"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                value={otp[0]}
                                ref={inputRefs[0]}
                                className="w-full px-3 py-2 bg-transparent border border-white rounded text-center text-white outline-none"
                                onChange={(e) => {
                                    const numericValue = e.target.value.replace(/[^0-9]/g, "").slice(0, 1);
                                    handleOtpChange(numericValue, 0);
                                }}
                            />
                            <input
                                type="text"
                                maxLength="1"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                value={otp[1]}
                                ref={inputRefs[1]}
                                className="w-full px-3 py-2 bg-transparent border border-white rounded text-center text-white outline-none"
                                onChange={(e) => {
                                    const numericValue = e.target.value.replace(/[^0-9]/g, "").slice(0, 1);
                                    handleOtpChange(numericValue, 1);
                                }}
                            />
                            <input
                                type="text"
                                maxLength="1"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                value={otp[2]}
                                ref={inputRefs[2]}
                                className="w-full px-3 py-2 bg-transparent border border-white rounded text-center text-white outline-none"
                                onChange={(e) => {
                                    const numericValue = e.target.value.replace(/[^0-9]/g, "").slice(0, 1);
                                    handleOtpChange(numericValue, 2);
                                }}
                            />
                            <input
                                type="text"
                                maxLength="1"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                value={otp[3]}
                                ref={inputRefs[3]}
                                className="w-full px-3 py-2 bg-transparent border border-white rounded text-center text-white outline-none"
                                onChange={(e) => {
                                    const numericValue = e.target.value.replace(/[^0-9]/g, "").slice(0, 1);
                                    handleOtpChange(numericValue, 3);
                                }}
                            />
                        </div>
                    </div>

                    {/* Submit Button */}

                    <button
                        type="submit"
                        className={`w-full py-2 bg-white text-black font-semibold rounded ${isOtpComplete ? 'cursor-pointer hover:bg-gray-300' : 'cursor-not-allowed opacity-50'}`}
                    >
                        Submit
                    </button>
                </form>

                {/* Register Link */}
                <p className="mt-6 text-sm">
                    New Here? Then create an account{" "}
                    <NavLink to={'/register'}><span className="underline cursor-pointer" >Register</span></NavLink>

                </p>
            </div>
        </div>
    )
}

export default Login