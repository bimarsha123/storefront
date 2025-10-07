"use client";

import { Fragment } from "react";
import clsx from "clsx";
import { Menu, Transition } from "@headlessui/react";
import { UserInfo } from "./components/UserInfo";
import { UserAvatar } from "./components/UserAvatar";
import { type UserDetailsFragment } from "@/gql/graphql";
import { logout } from "@/app/actions";
import { LinkWithChannel } from "@/ui/atoms/LinkWithChannel";

type Props = {
	user: UserDetailsFragment;
};

export function UserMenu({ user }: Props) {
	return (
		<Menu as="div" className="relative z-50">
			<Menu.Button className="relative flex transform rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 text-sm shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50">
				<span className="sr-only">Open user menu</span>

				{/* Abstract background element */}
				<div className="absolute inset-0">
					<div className="absolute -left-2 -top-2 h-6 w-6 rounded-full bg-white opacity-20 mix-blend-multiply blur-xl filter"></div>
				</div>

				<div className="relative z-10">
					<UserAvatar user={user} />
				</div>
			</Menu.Button>

			<Transition
				as={Fragment}
				enter="transition ease-out duration-100"
				enterFrom="transform opacity-0 scale-95"
				enterTo="transform opacity-100 scale-100"
				leave="transition ease-in duration-75"
				leaveFrom="transform opacity-100 scale-100"
				leaveTo="transform opacity-0 scale-95"
			>
				<Menu.Items className="absolute right-0 z-50 mt-2 w-56 origin-top-right divide-y divide-blue-100 overflow-hidden rounded-xl bg-white/90 py-1 text-start shadow-xl ring-1 ring-blue-200 ring-opacity-50 backdrop-blur-sm focus:outline-none">
					{/* Abstract background elements */}
					<div className="pointer-events-none absolute inset-0 overflow-hidden">
						<div className="absolute -right-8 -top-8 h-16 w-16 rounded-full bg-blue-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
						<div className="absolute -bottom-8 -left-8 h-12 w-12 rounded-full bg-cyan-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
						<div className="absolute left-1/4 top-1/3 h-8 w-8 rounded-full bg-sky-200 opacity-20 mix-blend-multiply blur-xl filter"></div>
					</div>

					<div className="relative z-10">
						<UserInfo user={user} />

						<div className="flex flex-col px-1 py-1">
							<Menu.Item>
								{({ active }) => (
									<LinkWithChannel
										href="/orders"
										className={clsx(
											active && "bg-blue-50",
											"mx-1 block rounded-lg px-4 py-2 text-sm font-medium text-blue-700 transition-colors duration-200 hover:text-blue-900",
										)}
									>
										<div className="flex items-center">
											<span className="mr-2">📦</span>
											My orders
										</div>
									</LinkWithChannel>
								)}
							</Menu.Item>
						</div>

						<div className="flex flex-col px-1 py-1">
							<Menu.Item>
								{({ active }) => (
									<LinkWithChannel
										href="/account"
										className={clsx(
											active && "bg-blue-50",
											"mx-1 block rounded-lg px-4 py-2 text-sm font-medium text-blue-700 transition-colors duration-200 hover:text-blue-900",
										)}
									>
										<div className="flex items-center">
											<span className="mr-2">👤</span>
											My Account
										</div>
									</LinkWithChannel>
								)}
							</Menu.Item>
						</div>

						<div className="flex flex-col px-1 py-1">
							<Menu.Item>
								{({ active }) => (
									<LinkWithChannel
										href="/settings"
										className={clsx(
											active && "bg-blue-50",
											"mx-1 block rounded-lg px-4 py-2 text-sm font-medium text-blue-700 transition-colors duration-200 hover:text-blue-900",
										)}
									>
										<div className="flex items-center">
											<span className="mr-2">⚙️</span>
											Settings
										</div>
									</LinkWithChannel>
								)}
							</Menu.Item>
						</div>

						<div className="my-1 border-t border-blue-100"></div>

						<div className="flex flex-col px-1 py-1">
							<Menu.Item>
								{({ active }) => (
									<form action={logout}>
										<button
											type="submit"
											className={clsx(
												active && "bg-red-50",
												"mx-1 block w-full rounded-lg px-4 py-2 text-start text-sm font-medium text-red-500 transition-colors duration-200 hover:text-red-700",
											)}
										>
											<div className="flex items-center">
												<span className="mr-2">🚪</span>
												Log Out
											</div>
										</button>
									</form>
								)}
							</Menu.Item>
						</div>
					</div>

					{/* Decorative accent */}
					<div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-300 via-cyan-300 to-sky-300"></div>
				</Menu.Items>
			</Transition>
		</Menu>
	);
}
