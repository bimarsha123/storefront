import { LinkWithChannel } from "../atoms/LinkWithChannel";
import { ProductImageWrapper } from "@/ui/atoms/ProductImageWrapper";

import type { ProductListItemFragment } from "@/gql/graphql";
import { formatMoneyRange } from "@/lib/utils";

export function ProductElement({
	product,
	loading,
	priority,
}: { product: ProductListItemFragment } & { loading: "eager" | "lazy"; priority?: boolean }) {
	return (
		<li data-testid="ProductElement" className="group relative">
			{/* Abstract background elements */}
			<div className="absolute inset-0 -z-10 overflow-hidden rounded-xl">
				<div className="absolute -left-10 -top-10 h-20 w-20 rounded-full bg-blue-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute -bottom-10 -right-10 h-16 w-16 rounded-full bg-cyan-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute left-1/2 top-1/2 h-12 w-12 rounded-full bg-sky-200 opacity-20 mix-blend-multiply blur-xl filter"></div>
			</div>

			<LinkWithChannel href={`/products/${product.slug}`} key={product.id} className="block">
				<div className="relative transform overflow-hidden rounded-xl border border-blue-100 bg-white/80 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
					{product?.thumbnail?.url && (
						<div className="relative overflow-hidden">
							<ProductImageWrapper
								loading={loading}
								src={product.thumbnail.url}
								alt={product.thumbnail.alt ?? ""}
								width={512}
								height={512}
								sizes={"512px"}
								priority={priority}
								className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
							/>
							{/* Decorative overlay */}
							<div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
						</div>
					)}

					<div className="mt-3 px-4 pb-4">
						<div className="flex items-start justify-between">
							<div className="flex-1">
								<h3 className="mt-1 bg-gradient-to-r from-blue-700 to-cyan-700 bg-clip-text text-sm font-bold text-transparent transition-all duration-300 group-hover:from-blue-800 group-hover:to-cyan-800">
									{product.name}
								</h3>
								<p className="mt-1 text-xs text-blue-500" data-testid="ProductElement_Category">
									{product.category?.name}
								</p>
							</div>
							<p
								className="mt-1 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-sm font-bold text-transparent"
								data-testid="ProductElement_PriceRange"
							>
								{formatMoneyRange({
									start: product?.pricing?.priceRange?.start?.gross,
									stop: product?.pricing?.priceRange?.stop?.gross,
								})}
							</p>
						</div>

						{/* Decorative accent line */}
						<div className="mt-3 h-0.5 w-full rounded-full bg-gradient-to-r from-blue-200 via-cyan-200 to-sky-200"></div>
					</div>
				</div>
			</LinkWithChannel>
		</li>
	);
}
