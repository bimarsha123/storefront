import { UserIcon } from "lucide-react";
import { UserMenu } from "./UserMenu";
import { CurrentUserDocument } from "@/gql/graphql";
import { executeGraphQL } from "@/lib/graphql";
import { LinkWithChannel } from "@/ui/atoms/LinkWithChannel";

export async function UserMenuContainer() {
	const { me: user } = await executeGraphQL(CurrentUserDocument, {
		cache: "no-cache",
	});

	// Common container styling for both logged-in and logged-out states
	const containerClasses =
		"relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50 overflow-visible";

	if (user) {
		return <UserMenu user={user} />;
	} else {
		return (
			<LinkWithChannel href="/login" className={`${containerClasses} flex items-center justify-center`}>
				{/* Abstract background element */}
				<div className="absolute inset-0">
					<div className="absolute -left-2 -top-2 h-6 w-6 rounded-full bg-white opacity-20 mix-blend-multiply blur-xl filter"></div>
				</div>

				<div className="relative z-10">
					<UserIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
					<span className="sr-only">Log in</span>
				</div>
			</LinkWithChannel>
		);
	}
}
