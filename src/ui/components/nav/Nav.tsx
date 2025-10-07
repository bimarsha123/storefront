import { Suspense } from "react";
import { UserMenuContainer } from "./components/UserMenu/UserMenuContainer";
import { CartNavItem } from "./components/CartNavItem";
import { NavLinks } from "./components/NavLinks";
import { MobileMenu } from "./components/MobileMenu";
import { SearchBar } from "./components/SearchBar";

export const Nav = ({ channel }: { channel: string }) => {
	return (
		<nav
			className="relative w-full overflow-visible rounded-xl bg-gradient-to-r from-blue-50 to-cyan-100 shadow-lg"
			aria-label="Main navigation"
		>
			{/* Abstract background elements */}
			<div className="pointer-events-none absolute inset-0 overflow-hidden">
				<div className="absolute -left-10 -top-10 h-24 w-24 rounded-full bg-blue-200 opacity-40 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute -bottom-8 -right-8 h-20 w-20 rounded-full bg-cyan-200 opacity-40 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute left-1/4 top-1/2 h-16 w-16 rounded-full bg-sky-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
			</div>

			<div className="relative z-10 flex flex-row-reverse items-center justify-between gap-4 p-4 sm:flex-row lg:p-6">
				{/* Left side: Navigation links (hidden on mobile) */}
				<div className="mr-5 hidden w-full flex-1 md:flex">
					<ul className="flex  gap-5 overflow-x-auto whitespace-nowrap lg:gap-8">
						<NavLinks channel={channel} />
					</ul>
				</div>

				{/* Center: Search bar (hidden on mobile) */}
				<div className="hidden flex-1 justify-center md:flex">
					<SearchBar channel={channel} />
				</div>

				{/* Right side: User menu and cart */}
				<div className="flex items-center justify-end gap-4 whitespace-nowrap lg:gap-6">
					{/* Mobile menu button (only visible on mobile) */}
					<div className="md:hidden">
						<Suspense fallback={<div className="h-8 w-8 animate-pulse rounded-full bg-blue-200" />}>
							<MobileMenu>
								<SearchBar channel={channel} />
								<NavLinks channel={channel} />
							</MobileMenu>
						</Suspense>
					</div>

					{/* Cart */}
					<Suspense fallback={<div className="h-8 w-8 animate-pulse rounded-full bg-blue-200" />}>
						<CartNavItem channel={channel} />
					</Suspense>

					{/* User menu */}
					<Suspense fallback={<div className="h-8 w-8 animate-pulse rounded-full bg-blue-200" />}>
						<UserMenuContainer />
					</Suspense>
				</div>
			</div>

			{/* Decorative abstract elements */}
			<div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-300 via-cyan-300 to-sky-300"></div>
			<div className="absolute right-2 top-2 h-3 w-3 rounded-full bg-blue-300 opacity-60"></div>
			<div className="absolute bottom-2 left-2 h-2 w-2 rounded-full bg-cyan-300 opacity-60"></div>
		</nav>
	);
};
