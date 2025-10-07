import { redirect } from "next/navigation";
import { SearchIcon } from "lucide-react";

export const SearchBar = ({ channel }: { channel: string }) => {
	async function onSubmit(formData: FormData) {
		"use server";
		const search = formData.get("search") as string;
		if (search && search.trim().length > 0) {
			redirect(`/${encodeURIComponent(channel)}/search?query=${encodeURIComponent(search)}`);
		}
	}

	return (
		<form action={onSubmit} className="group relative flex w-full items-center justify-items-center text-sm">
			<div className="relative w-full">
				{/* Abstract background elements */}
				<div className="absolute inset-0 -z-10 overflow-hidden rounded-xl">
					<div className="absolute -left-4 -top-4 h-12 w-12 rounded-full bg-blue-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
					<div className="absolute -bottom-4 -right-4 h-10 w-10 rounded-full bg-cyan-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
				</div>

				<label className="w-full">
					<span className="sr-only">search for products</span>
					<input
						type="text"
						name="search"
						placeholder="Search products..."
						autoComplete="on"
						required
						className="h-8 w-full rounded-lg border border-blue-200 bg-white/80 px-4 py-2 pr-10 text-sm text-blue-900 backdrop-blur-sm transition-all duration-300 placeholder:text-blue-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50"
					/>
				</label>

				{/* Decorative accent line */}
				<div className="absolute bottom-0 left-4 h-0.5 w-8 bg-gradient-to-r from-blue-300 to-cyan-300"></div>

				<div className="absolute inset-y-0 right-0 flex items-center pr-2">
					<button
						type="submit"
						className="inline-flex aspect-square w-8 transform items-center justify-center rounded-lg bg-gradient-to-br from-blue-400 to-cyan-500 text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50 group-invalid:pointer-events-none group-invalid:opacity-80"
					>
						<span className="sr-only">search</span>
						<SearchIcon aria-hidden className="h-4 w-4" />
					</button>
				</div>
			</div>
		</form>
	);
};
