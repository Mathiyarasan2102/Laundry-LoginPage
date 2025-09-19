import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import storeFrontImg from "./assets/Img.jpg"; // 👈 left-side image
import logoImg from "./assets/Logo.jpg";      // 👈 logo image

export default function LaundryLoginPage() {
    const [email, setEmail] = useState("");

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-green-950 text-white">
            {/* Left Section - Full Image */}
            <div className="lg:w-1/2 w-full bg-black flex items-center justify-center">
                <img
                    src={storeFrontImg}
                    alt="City Wash Storefront"
                    className="w-[990] h-full"
                />
            </div>

            {/* Right Section - Login Form */}
            <div className="lg:w-1/2 w-full flex flex-col p-6 relative bg-green-950">
                {/* Logo in top-right */}
                <div className="absolute top-4 right-4">
                    <img src={logoImg} alt="City Wash Logo" className="h-10 rounded" />
                </div>

                {/* Centered login card */}
                <div className="flex flex-1 items-center justify-center">
                    <div className="w-full max-w-md bg-green-900 text-white shadow-xl rounded-xl p-6">
                        <h2 className="text-2xl font-bold text-center mb-2">Welcome Back!</h2>
                        <p className="text-center text-sm mb-6">Login to your account</p>

                        <div className="space-y-4">
                            {/* Input field */}
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full p-3 rounded-lg bg-green-800 border border-green-700 focus:ring-2 focus:ring-green-500 outline-none"
                            />

                            {/* OTP button */}
                            <button className="w-full p-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold">
                                Send OTP
                            </button>

                            {/* Divider */}
                            <div className="flex items-center gap-2 my-4">
                                <hr className="flex-1 border-gray-600" />
                                <span className="text-gray-400 text-sm">or</span>
                                <hr className="flex-1 border-gray-600" />
                            </div>

                            {/* Google button */}
                            <button className="w-full flex items-center justify-center gap-2 p-3 bg-white text-black rounded-lg hover:bg-gray-200 font-semibold">
                                Login with <FcGoogle className="text-xl" />
                            </button>

                            {/* Signup link */}
                            <p className="text-center text-sm text-gray-300 mt-4">
                                Don’t have an account?{" "}
                                <a href="#" className="text-green-400 font-semibold">
                                    Sign Up
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}
