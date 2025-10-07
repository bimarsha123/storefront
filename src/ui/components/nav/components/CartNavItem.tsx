import { ShoppingBagIcon } from "lucide-react";
import clsx from "clsx";
import * as Checkout from "@/lib/checkout";
import { LinkWithChannel } from "@/ui/atoms/LinkWithChannel";

export const CartNavItem = async ({ channel }: { channel: string }) => {
	const checkoutId = await Checkout.getIdFromCookies(channel);
	const checkout = checkoutId ? await Checkout.find(checkoutId) : null;

	const lineCount = checkout ? checkout.lines.reduce((result, line) => result + line.quantity, 0) : 0;

	return (
		<LinkWithChannel href="/cart" className="relative flex items-center" data-testid="CartNavItem">
			{/* Abstract background elements */}
			<div className="absolute inset-0 -z-10">
				<div className="absolute -left-2 -top-2 h-8 w-8 rounded-full bg-blue-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute -bottom-2 -right-2 h-6 w-6 rounded-full bg-cyan-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
			</div>

			<div className="relative flex h-8 w-8 transform items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50">
				<ShoppingBagIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
			</div>

			{lineCount > 0 ? (
				<div
					className={clsx(
						"absolute bottom-0 right-0 -mb-1 -mr-1 flex h-5 flex-col items-center justify-center rounded-full bg-gradient-to-br from-red-400 to-red-600 text-xs font-bold text-white shadow-md",
						lineCount > 9 ? "w-[3ch]" : "w-[2ch]",
					)}
				>
					{lineCount} <span className="sr-only">item{lineCount > 1 ? "s" : ""} in cart, view bag</span>
				</div>
			) : (
				<span className="sr-only">0 items in cart</span>
			)}
		</LinkWithChannel>
	);
};
