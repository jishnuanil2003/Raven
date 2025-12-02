import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { NavLink } from 'react-router-dom';

const Register = () => {
    const [name, setName] = useState('');
    const [mobile, setMobile] = useState('');
    const [email, setEmail] = useState('');

    const isFormValid = name && mobile && email && /^[0-9]{10}$/.test(mobile) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    return (
        <div className="min-h-screen w-screen bg-black text-white flex items-center justify-center p-10">
            <div className="w-full max-w-md flex flex-col items-center">

                {/* Logo */}
                <img src={logo} alt="Logo" className="w-20 mb-6" />

                {/* Heading */}
                <h2 className="text-2xl font-bold mb-6">Welcome Buddy! Create an Account</h2>

                {/* Form */}
                <form className="space-y-5 w-full">
                    {/* Name */}
                    <div>
                        <label className="block mb-1 text-sm">Name <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-3 py-2 bg-transparent border border-white rounded outline-none text-white"
                        />
                    </div>

                    {/* Mobile */}
                    <div>
                        <label className="block mb-1 text-sm">Mobile <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            maxLength="10"
                            inputMode="numeric"
                            required
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, ''))}
                            className="w-full px-3 py-2 bg-transparent border border-white rounded outline-none text-white"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block mb-1 text-sm">Email <span className="text-red-500">*</span></label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 bg-transparent border border-white rounded outline-none text-white"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={!isFormValid}
                        className={`w-full py-2 bg-white text-black font-semibold rounded ${isFormValid ? 'cursor-pointer hover:bg-gray-300' : 'cursor-not-allowed opacity-50'}`}
                    >
                        Submit
                    </button>
                </form>

                {/* Login Link */}
                <p className="mt-6 text-sm">
                    Already have an account?{" "}
                    <NavLink to={'/login'}><span className="underline cursor-pointer">Login</span></NavLink>
                </p>
            </div>
        </div>
    )
}

export default Register;
