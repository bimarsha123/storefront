import Link from "next/link";
import { getServerAuthClient } from "@/app/config";

export async function LoginForm() {
	return (
		<div className="relative mx-auto mt-16 w-full max-w-lg">
			{/* Abstract background elements */}
			<div className="absolute inset-0 -z-10 overflow-hidden rounded-2xl">
				<div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-blue-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute -bottom-20 -right-20 h-32 w-32 rounded-full bg-cyan-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute left-1/2 top-1/2 h-24 w-24 rounded-full bg-sky-200 opacity-20 mix-blend-multiply blur-xl filter"></div>
			</div>

			<form
				className="relative z-10 rounded-2xl border border-blue-200 bg-white/80 p-8 shadow-xl backdrop-blur-sm"
				action={async (formData) => {
					"use server";

					const email = formData.get("email")?.toString();
					const password = formData.get("password")?.toString();

					if (!email || !password) {
						throw new Error("Email and password are required");
					}

					const { data } = await (
						await getServerAuthClient()
					).signIn({ email, password }, { cache: "no-store" });

					if (data.tokenCreate.errors.length > 0) {
						// setErrors(data.tokenCreate.errors.map((error) => error.message));
						// setFormValues(DefaultValues);
					}
				}}
			>
				<h2 className="mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-center text-2xl font-bold text-transparent">
					Welcome Back
				</h2>

				<div className="mb-4">
					<label className="sr-only" htmlFor="email">
						Email
					</label>
					<div className="relative">
						<input
							type="email"
							name="email"
							placeholder="Email"
							className="w-full rounded-lg border border-blue-200 bg-blue-50/50 px-4 py-3 text-blue-900 placeholder-blue-400 transition-all duration-300 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-300"
						/>
						<div className="absolute bottom-0 left-4 h-0.5 w-10 bg-gradient-to-r from-blue-300 to-cyan-300"></div>
					</div>
				</div>

				<div className="mb-6">
					<label className="sr-only" htmlFor="password">
						Password
					</label>
					<div className="relative">
						<input
							type="password"
							name="password"
							placeholder="Password"
							autoCapitalize="off"
							autoComplete="off"
							className="w-full rounded-lg border border-blue-200 bg-blue-50/50 px-4 py-3 text-blue-900 placeholder-blue-400 transition-all duration-300 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-300"
						/>
						<div className="absolute bottom-0 left-4 h-0.5 w-10 bg-gradient-to-r from-blue-300 to-cyan-300"></div>
					</div>
				</div>

				<button
					className="w-full transform rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 px-4 py-3 font-medium text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50"
					type="submit"
				>
					Log In
				</button>

				<div className="mt-6 text-center">
					<p className="text-blue-700">
						Dont have an account?{" "}
						<Link
							href="/signup"
							className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text font-semibold text-transparent transition-all duration-300 hover:from-blue-700 hover:to-cyan-700"
						>
							Sign up
						</Link>
					</p>
				</div>
			</form>
		</div>
	);
}
