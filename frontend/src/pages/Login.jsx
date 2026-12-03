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
    const {isLoading} = useSelector((state) => state.auth);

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
        <div className="w-full h-screen grid sm:grid-cols-2 bg-zinc-950">
            {/*left side*/}
            <div className="col-span-1  sm:p-10">
                <h1 className="font-bold text-5xl logo flex text-red-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="1.4em" height="1.4em" viewBox="0 0 80 80">
                        <g fill="none">
                            <path fill="#2f80ed" d="m40 68l-.65 1.891a2 2 0 0 0 1.3 0zm-4.22-1.452l-.651 1.891zM42 26.928a2 2 0 0 0-4 0zm2.22 39.62l-.65-1.891zm21.527-15.574a2 2 0 0 0-3.494-1.948zm-48-1.948a2 2 0 0 0-3.494 1.948zM40.65 66.109l-4.221-1.452l-1.301 3.782l4.22 1.452zM38 26.929V68h4V26.928zm2.65 42.962l4.221-1.452l-1.301-3.782l-4.22 1.452zm4.221-1.452a38.1 38.1 0 0 0 20.876-17.465l-3.494-1.948a34.1 34.1 0 0 1-18.683 15.63zm-8.441-3.782a34.1 34.1 0 0 1-18.683-15.631l-3.494 1.948A38.1 38.1 0 0 0 35.13 68.44z"></path>
                            <path fill="#9b51e0" stroke="#9b51e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="m16 42l5 8H11l4.883-7.813zm48 0l5 8H59l4.883-7.813z"></path>
                            <path fill="#56ccf2" stroke="#2f80ed" strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M36.536 14a6.928 6.928 0 1 1 6.928 12a6.928 6.928 0 0 1-6.928-12"></path>
                            <path stroke="#9b51e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M32 36h16"></path>
                        </g>
                    </svg>
                    CloudHook
                </h1>
                <div className=" h-140 mt-12  flex flex-col justify-center gap-4 ">
                    <p className="text-6xl font-medium text-zinc-100">Secure, Simple & Fast </p>
                    <p className="text-6xl font-medium bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Cloud Storage.</p>

                    <p className="w-100 max-w-110 mt-8 font-medium text-zinc-400">Store your files securely in our drive, organize
                        into folders, share with permissions and access anywhere.</p>
                </div>
                <small className="text-zinc-600">&copy; 2026 CloudFox. All rights reserved.</small>
            </div>

            {/*right side*/}
            <div className="col-span-1 flex items-center justify-center bg-gradient-to-br from-violet-950/60 via-zinc-950 to-fuchsia-950/60 p-8">
                <form className="w-full max-w-md bg-zinc-900/80 border border-white/10 rounded-2xl p-8 space-y-6" onSubmit={handleSubmit(on_Submit)}>
                    <h2 className="text-3xl font-bold text-center text-zinc-100">
                        {isResister ? "Create Account" : "Welcome Back"}
                    </h2>

                    {isResister && (
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-zinc-400">Name</label>
                            <input
                                type="text"
                                {...register("name")}
                                className="w-full px-4 py-3 bg-zinc-950 border border-white/10 rounded-lg text-zinc-100 placeholder-zinc-600 focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition"
                                placeholder="Enter your name"
                            />
                            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-zinc-400">Email</label>
                        <input
                            type="email"
                            {...register("email")}
                            className="w-full px-4 py-3 bg-zinc-950 border border-white/10 rounded-lg text-zinc-100 placeholder-zinc-600 focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition"
                            placeholder="Enter your email"
                        />
                        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-zinc-400">Password</label>
                        <input
                            type="password"
                            {...register("password")}
                            className="w-full px-4 py-3 bg-zinc-950 border border-white/10 rounded-lg text-zinc-100 placeholder-zinc-600 focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition"
                            placeholder="Enter your password"
                        />
                        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-3 rounded-lg font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Processing..." : (isResister ? "Sign Up" : "Sign In")}
                    </button>

                    <p className="text-center text-zinc-400">
                        {isResister ? "Already have an account? " : "Don't have an account? "}
                        <Link to={isResister ? "/login" : "/register"}
                            className="text-violet-400 font-semibold hover:text-violet-300 transition"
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