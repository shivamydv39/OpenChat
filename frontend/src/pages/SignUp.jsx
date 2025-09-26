import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { checkValidSignUpFrom } from "../utils/validate";
import { PiEye, PiEyeClosedLight } from "react-icons/pi";

const SignUp = () => {
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [load, setLoad] = useState("");
	const [isShow, setIsShow] = useState(false);
	const navigate = useNavigate();

	const signUpUser = (e) => {
		toast.loading("Creating your account...");
		e.target.disabled = true;
		fetch(`${import.meta.env.VITE_BACKEND_URL}/api/auth/signup`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ firstName, lastName, email, password }),
		})
			.then((response) => response.json())
			.then((json) => {
				setLoad("");
				e.target.disabled = false;
				toast.dismiss();
				if (json.token) {
					navigate("/signin");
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

	const handleSignup = (e) => {
		if (firstName && lastName && email && password) {
			const validError = checkValidSignUpFrom(firstName, lastName, email, password);
			if (validError) {
				toast.error(validError);
				return;
			}
			setLoad("Signing Up...");
			signUpUser(e);
		} else {
			toast.error("All fields are required");
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#0f172a] to-[#1e293b] px-4 py-10">
			<div className="w-full max-w-md p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl">
				<h2 className="text-3xl font-bold text-white text-center mb-6">
					Create Your Account
				</h2>
				<form className="space-y-5">
					{/* First Name */}
					<div>
						<label className="block text-slate-300 mb-1">First Name</label>
						<input
							type="text"
							value={firstName}
							onChange={(e) => setFirstName(e.target.value)}
							placeholder="John"
							className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					{/* Last Name */}
					<div>
						<label className="block text-slate-300 mb-1">Last Name</label>
						<input
							type="text"
							value={lastName}
							onChange={(e) => setLastName(e.target.value)}
							placeholder="Doe"
							className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					{/* Email */}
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

					{/* Password */}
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
							handleSignup(e);
							e.preventDefault();
						}}
						className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition duration-300 text-white font-semibold text-lg shadow-md disabled:opacity-60"
					>
						{load || "Sign Up"}
					</button>
				</form>

				{/* Divider */}
				<div className="mt-6 text-center text-slate-400 text-sm">
					Already have an account?{" "}
					<Link
						to="/signin"
						className="text-blue-400 hover:underline font-medium"
					>
						Sign In
					</Link>
				</div>
			</div>
		</div>
	);
};

export default SignUp;
