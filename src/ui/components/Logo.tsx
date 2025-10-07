"use client";

import { usePathname } from "next/navigation";
import { LinkWithChannel } from "../atoms/LinkWithChannel";

const companyName = "KHOJANDI";

export const Logo = () => {
	const pathname = usePathname();

	// Abstract icon component
	const AbstractIcon = () => (
		<div className="relative flex-shrink-0">
			<div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 shadow-md">
				<div className="h-2.5 w-2.5 rounded-full bg-white/80"></div>
			</div>
			<div className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-blue-300 opacity-60"></div>
		</div>
	);

	// Mobile-optimized logo content
	const mobileLogoContent = (
		<div className="flex items-center space-x-1.5">
			<AbstractIcon />
			<span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-sm font-bold text-transparent">
				{companyName}
			</span>
		</div>
	);

	// Desktop logo content (unchanged)

	if (pathname === "/") {
		return (
			<h1 className="flex items-center font-bold" aria-label="homepage">
				{mobileLogoContent}
			</h1>
		);
	}
	return (
		<div className="flex items-center font-bold">
			<LinkWithChannel aria-label="homepage" href="/">
				{mobileLogoContent}
			</LinkWithChannel>
		</div>
	);
};
