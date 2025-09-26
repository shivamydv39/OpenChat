import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { addAuth } from "../redux/slices/authSlice";
import { checkValidSignInFrom } from "../utils/validate";
import { PiEye, PiEyeClosedLight } from "react-icons/pi";

const SignIn = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [load, setLoad] = useState("");
	const [isShow, setIsShow] = useState(false);
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const logInUser = (e) => {
		toast.loading("Signing you in...");
		e.target.disabled = true;
		fetch(`${import.meta.env.VITE_BACKEND_URL}/api/auth/signin`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ email, password }),
		})
			.then((response) => response.json())
			.then((json) => {
				setLoad("");
				e.target.disabled = false;
				toast.dismiss();
				if (json.token) {
					localStorage.setItem("token", json.token);
					dispatch(addAuth(json.data));
					navigate("/");
					toast.success(json?.message);
				} else {
					toast.error(json?.message);
				}
			})
			.catch((error) => {
				setLoad("");
				toast.dismiss();
				toast.error("Error: " + error.code);
				e.target.disabled = false;
			});
	};

	const handleLogin = (e) => {
		if (email && password) {
			const validError = checkValidSignInFrom(email, password);
			if (validError) {
				toast.error(validError);
				return;
			}
			setLoad("Signing In...");
			logInUser(e);
		} else {
			toast.error("All fields are required");
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-slate-900 to-slate-700 px-4 py-10">
			<div className="w-full max-w-md p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl">
				<h2 className="text-3xl font-bold text-white text-center mb-6">
					Welcome Back
				</h2>
				<form className="space-y-5">
					{/* Email Input */}
					<div>
						<label className="block text-slate-300 mb-1">Email Address</label>
						<input
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder="you@example.com"
							className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					{/* Password Input */}
					<div>
						<label className="block text-slate-300 mb-1">Password</label>
						<div className="relative">
							<input
								type={isShow ? "text" : "password"}
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								placeholder="••••••••"
								className="w-full px-4 py-3 pr-12 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
							/>
							<span
								onClick={() => setIsShow(!isShow)}
								className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-white/70 hover:text-white"
							>
								{isShow ? <PiEyeClosedLight size={20} /> : <PiEye size={20} />}
							</span>
						</div>
					</div>

					{/* Submit Button */}
					<button
						onClick={(e) => {
							e.preventDefault();
							handleLogin(e);
						}}
						className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition duration-300 text-white font-semibold text-lg shadow-md disabled:opacity-60"
					>
						{load || "Sign In"}
					</button>
				</form>

				{/* Forgot + SignUp Links */}
				<div className="mt-6 text-center space-y-2 text-sm text-slate-300">
					<div>
						<Link
							to="#"
							className="text-blue-400 hover:underline"
						>
							Forgot Password?
						</Link>
					</div>
					<div>
						Don't have an account?{" "}
						<Link
							to="/signup"
							className="text-blue-400 hover:underline font-medium"
						>
							Sign Up
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SignIn;
