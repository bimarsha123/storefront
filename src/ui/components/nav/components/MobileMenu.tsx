"use client";

import { Fragment, type ReactNode } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { Logo } from "../../Logo";
import { useMobileMenu } from "./useMobileMenu";
import { OpenButton } from "./OpenButton";
import { CloseButton } from "./CloseButton";

type Props = {
	children: ReactNode;
};

export const MobileMenu = ({ children }: Props) => {
	const { closeMenu, openMenu, isOpen } = useMobileMenu();

	return (
		<>
			<Transition show={isOpen}>
				<Dialog onClose={closeMenu} className="relative z-50">
					<Transition.Child
						as={Fragment}
						enter="motion-safe:transition-opacity motion-safe:duration-300"
						enterFrom="opacity-0"
						enterTo="opacity-100"
						leave="motion-safe:transition-opacity motion-safe:duration-200"
						leaveFrom="opacity-100"
						leaveTo="opacity-0"
					>
						<div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
					</Transition.Child>

					<Dialog.Panel className="fixed inset-y-0 right-0 z-20 flex w-full max-w-sm flex-col overflow-hidden">
						{/* Abstract background elements */}
						<div className="pointer-events-none absolute inset-0 overflow-hidden">
							<div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
							<div className="absolute -bottom-20 -left-20 h-32 w-32 rounded-full bg-cyan-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
							<div className="absolute left-1/2 top-1/2 h-24 w-24 rounded-full bg-sky-200 opacity-20 mix-blend-multiply blur-xl filter"></div>
						</div>

						<Transition.Child
							className="sticky top-0 z-10 flex h-8 shrink-0 border-b border-blue-200 bg-gradient-to-r from-blue-50 to-cyan-100 px-3 backdrop-blur-md"
							enter="motion-safe:transition-all motion-safe:duration-200"
							enterFrom="opacity-0 -translate-y-2"
							enterTo="opacity-100 translate-y-0"
							leave="motion-safe:transition-all motion-safe:duration-200"
							leaveFrom="opacity-100 translate-y-0"
							leaveTo="opacity-0 -translate-y-2"
						>
							<div className="flex w-full items-center justify-between">
								<Logo />
								<CloseButton onClick={closeMenu} aria-controls="mobile-menu" />
							</div>
						</Transition.Child>

						<Transition.Child
							as={Fragment}
							enter="motion-safe:transition-all motion-safe:duration-300"
							enterFrom="opacity-0 translate-x-8"
							enterTo="opacity-100 translate-x-0"
							leave="motion-safe:transition-all motion-safe:duration-200"
							leaveFrom="opacity-100 translate-x-0"
							leaveTo="opacity-0 translate-x-8"
						>
							<div className="relative flex-1 overflow-y-auto bg-white/80 backdrop-blur-sm">
								<ul
									className="flex h-full flex-col-reverse items-end divide-y divide-blue-100 whitespace-nowrap p-4 pt-2 [&>li]:py-3"
									id="mobile-menu"
								>
									{children}
								</ul>

								{/* Decorative abstract elements */}
								<div className="absolute bottom-4 left-4 flex space-x-2">
									<div className="h-3 w-3 rounded-full bg-blue-300 opacity-60"></div>
									<div className="h-2 w-2 rounded-full bg-cyan-300 opacity-60"></div>
									<div className="h-4 w-4 rounded-full bg-sky-300 opacity-40"></div>
								</div>
							</div>
						</Transition.Child>
					</Dialog.Panel>
				</Dialog>
			</Transition>
			<OpenButton onClick={openMenu} aria-controls="mobile-menu" />
		</>
	);
};
