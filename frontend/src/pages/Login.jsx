import React from 'react';
import {useNavigate} from "react-router-dom";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import {Link} from "react-router-dom";
import toast from "react-hot-toast";
import {useDispatch, useSelector} from "react-redux";
import {loginUser, registerUser, logoutUser, clearError} from "../redux/authSlice.js";

const authSchema = z.object({
    name: z.string().min(4, "Name should be at least 4 characters.").optional(),
    email: z.email(),
    password: z.string().min(4, "Password should be at least 4 characters.")
})

function Login({mode = "login"}) {



    const { register, handleSubmit, formState: {errors, isSubmitting}} = useForm(
        {
        resolver: zodResolver(authSchema),
        mode: 'onChange'
    }
    )

    const isResister = mode === "register";
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {isLoading, error, isAuthenticated} = useSelector((state) => state.auth);

    async function on_Submit(data){

        try {
            if (isResister) {
                const result = await dispatch(registerUser(data));
                console.log('result-->',result)
                if (registerUser.fulfilled.match(result)) {
                    toast.success("Registration successful!");
                    navigate("/");
                } else {
                    toast.error(result.payload || "Registration failed");
                }
            } else {
                const result = await dispatch(loginUser(data));
                if (loginUser.fulfilled.match(result)) {
                    toast.success("Login successful!");
                    navigate("/");
                } else {
                    toast.error(result.payload || "Login failed");
                }
            }
        } catch (error) {
            console.error("Auth error:", error);
            toast.error("An unexpected error occurred");
        }
    }

    async function handleLogout() {
        try {
            const result = await dispatch(logoutUser());
            if (logoutUser.fulfilled.match(result)) {
                toast.success("Logged out successfully");
                navigate("/login");
            } else {
                toast.error(result.payload || "Logout failed");
            }
        } catch (error) {
            console.error("Logout error:", error);
            toast.error("An unexpected error occurred");
        }
    }

    return (
        <div className="w-full  h-screen grid sm:grid-cols-2 ">
            {/*left side*/}
            <div className="col-span-1  sm:p-10">
                <h1 className="font-bold text-5xl logo flex">
                    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                        <g fill="none" stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2}>
                            <path fill="#ff6fa5" fillOpacity={0.55} fillRule="evenodd"
                                  d="m14.58 18.54l-1.48 1.01l-1.1.95l-1.1-.95l-1.48-1.01l-5.92-3.29l.54-.9l.42-.9l.3-.9l.15-.72l.09-.9l.01-6.38l.16-.47l.3-.27l.26-.06l.3.03l.47.22l3.15 2.69l.47.23l.53.08h2.7l.53-.08l.32-.13l.29-.21L17.5 4l.16-.1l.31-.12l.44-.01l.34.2l.15.24l.1.54v6l.06.9l.18.9l.3.9l.42.9l.54.9z"
                                  stroke="none"></path>
                            <path fill="#ff6f9c" fillOpacity={0.55}
                                  d="M7.4 14.55a1.15.7 0 1 0 2.3 0a1.15.7 0 1 0-2.3 0m6.9 0a1.15.7 0 1 0 2.3 0a1.15.7 0 1 0-2.3 0"
                                  stroke="none"></path>
                            <path stroke="#fff" strokeOpacity={0.9} strokeWidth={0.85}
                                  d="m15.47 7.99l-.63.39l-.59.21l-.75.11l-.81.02m-1.05 0z" className="wm-shine"></path>
                            <path
                                d="M12 20.5c-1-1-2.5-2-4-2.75l-4.5-2.5Q5 13 5 10.75v-6c0-1 .75-1.25 1.5-.75l3.01 2.58Q10 7 10.65 7h2.7q.65 0 1.14-.42L17.5 4c.75-.5 1.5-.25 1.5.75v6q0 2.25 1.5 4.5l-4.5 2.5c-1.5.75-3 1.75-4 2.75"
                                className="wm-k"></path>
                            <path d="M9.5 12.25v.5m5-.5v.5m-3.25 5h1.5l-.75.75zM6.5 7v2.5m11-2.5v2.5"
                                  className="wm-a"></path>
                            <path fill="#ff5c9a"
                                  d="M13.8 4.47c-.65-.51-1.55-1.16-1.55-1.93c0-.7.5-1.09.99-1.09c.34 0 .56.22.56.5c0-.28.22-.5.56-.5c.49 0 .99.39.99 1.09c0 .77-.9 1.42-1.55 1.93"
                                  className="wm-deco" stroke="none"></path>
                        </g>
                    </svg>
                    CloudFox
                </h1>
                <div className=" h-140 mt-40  flex flex-col justify-center gap-">
                    <p className="text-5xl font-medium ">Secure, Simple & Fast </p>
                    <p className="text-5xl font-medium  text-[#8E44B4]">Cloud Storage.</p>

                    <p className="w-100 max-w-110 mt-8 font-medium">Store your files securely in our drive, organize
                        into folders, share with permissions and access anywhere.</p>
                </div>
                <small>&copy; 2026 CloudFox. All rights reserved.</small>
            </div>

            {/*right side*/}
            <div className="col-span-1 flex items-center justify-center bg-linear-to-br from-purple-50 to-fuchsia-50 p-8">
                <form className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6" onSubmit={handleSubmit(on_Submit)}>
                    <h2 className="text-3xl font-bold text-center text-gray-800">
                        {isResister ? "Create Account" : "Welcome Back"}
                    </h2>

                    {isResister && (
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input
                                type="text"
                                {...register("name")}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                                placeholder="Enter your name"
                            />
                            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            {...register("email")}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                            placeholder="Enter your email"
                        />
                        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            {...register("password")}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                            placeholder="Enter your password"
                        />
                        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-linear-to-r from-purple-600 to-fuchsia-700 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-fuchsia-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Processing..." : (isResister ? "Sign Up" : "Sign In")}
                    </button>

                    <p className="text-center text-gray-600">
                        {isResister ? "Already have an account? " : "Don't have an account? "}
                        <Link to={isResister ? "/login" : "/register"}
                            className="text-purple-600 font-semibold hover:text-purple-800 transition"
                        >
                            {isResister ? "Sign In" : "Sign Up"}
                        </Link>
                    </p>
                </form>
            </div>

        </div>
    );
}

export default Login;