import Link from "next/link";
import Image from "next/image";
import { LinkWithChannel } from "../atoms/LinkWithChannel";
import { ChannelSelect } from "./ChannelSelect";
import { ChannelsListDocument, MenuGetBySlugDocument } from "@/gql/graphql";
import { executeGraphQL } from "@/lib/graphql";

export async function Footer({ channel }: { channel: string }) {
	const footerLinks = await executeGraphQL(MenuGetBySlugDocument, {
		variables: { slug: "footer", channel },
		revalidate: 60 * 60 * 24,
	});
	const channels = process.env.SALEOR_APP_TOKEN
		? await executeGraphQL(ChannelsListDocument, {
				withAuth: false, // disable cookie-based auth for this call
				headers: {
					// and use app token instead
					Authorization: `Bearer ${process.env.SALEOR_APP_TOKEN}`,
				},
			})
		: null;
	const currentYear = new Date().getFullYear();

	return (
		<footer className="relative overflow-hidden border-t border-blue-300 bg-gradient-to-b from-blue-100 to-cyan-200">
			{/* Abstract background elements */}
			<div className="pointer-events-none absolute inset-0 overflow-hidden">
				<div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-blue-300 opacity-30 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute -bottom-20 -right-20 h-32 w-32 rounded-full bg-cyan-300 opacity-30 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute left-1/2 top-1/2 h-24 w-24 rounded-full bg-sky-300 opacity-20 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute right-1/4 top-1/4 h-16 w-16 rounded-full bg-blue-400 opacity-20 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute bottom-1/3 left-1/3 h-20 w-20 rounded-full bg-cyan-400 opacity-20 mix-blend-multiply blur-xl filter"></div>
			</div>

			<div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
				<div className="grid grid-cols-1 gap-8 py-16 md:grid-cols-2 lg:grid-cols-3">
					{footerLinks.menu?.items?.map((item) => {
						return (
							<div
								key={item.id}
								className="rounded-xl border border-blue-300 bg-white/90 p-6 shadow-md backdrop-blur-sm"
							>
								<h3 className="text-sm font-bold text-gray-900">{item.name}</h3>
								<ul className="mt-4 space-y-3">
									{item.children?.map((child) => {
										if (child.category) {
											return (
												<li key={child.id} className="text-sm">
													<LinkWithChannel
														href={`/categories/${child.category.slug}`}
														className="text-gray-800 transition-colors duration-300 hover:text-gray-950"
													>
														{child.category.name}
													</LinkWithChannel>
												</li>
											);
										}
										if (child.collection) {
											return (
												<li key={child.id} className="text-sm">
													<LinkWithChannel
														href={`/collections/${child.collection.slug}`}
														className="text-gray-800 transition-colors duration-300 hover:text-gray-950"
													>
														{child.collection.name}
													</LinkWithChannel>
												</li>
											);
										}
										if (child.page) {
											return (
												<li key={child.id} className="text-sm">
													<LinkWithChannel
														href={`/pages/${child.page.slug}`}
														className="text-gray-800 transition-colors duration-300 hover:text-gray-950"
													>
														{child.page.title}
													</LinkWithChannel>
												</li>
											);
										}
										if (child.url) {
											return (
												<li key={child.id} className="text-sm">
													<LinkWithChannel
														href={child.url}
														className="text-gray-800 transition-colors duration-300 hover:text-gray-950"
													>
														{child.name}
													</LinkWithChannel>
												</li>
											);
										}
										return null;
									})}
								</ul>
							</div>
						);
					})}
				</div>

				{channels?.channels && (
					<div className="mb-6 max-w-md rounded-xl border border-blue-300 bg-white/90 p-4 shadow-md backdrop-blur-sm">
						<label className="flex items-center gap-2 text-gray-900">
							<span className="text-sm font-medium">Change currency:</span>
							<ChannelSelect channels={channels.channels} />
						</label>
					</div>
				)}

				<div className="flex flex-col items-center justify-between gap-6 border-t border-blue-300 py-10 md:flex-row">
					<p className="text-sm font-medium text-gray-900">Copyright &copy; {currentYear} Your Store, Inc.</p>
					<div className="flex items-center gap-4">
						<p className="flex items-center gap-1 text-sm font-medium text-gray-900">
							Powered by{" "}
							<Link
								target={"_blank"}
								href={"https://saleor.io/"}
								className="font-bold text-gray-800 transition-all duration-300 hover:text-gray-950"
							>
								Saleor
							</Link>
						</p>
						<Link
							href={"https://github.com/saleor/saleor"}
							target={"_blank"}
							className="text-gray-700 transition-colors duration-300 hover:text-gray-900"
						>
							<Image alt="Saleor github repository" height={20} width={20} src={"/github-mark.svg"} />
						</Link>
					</div>
				</div>
			</div>

			{/* Decorative accent */}
			<div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-400"></div>
		</footer>
	);
}
