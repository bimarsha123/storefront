import clsx from "clsx";
import { XIcon } from "lucide-react";
import { type HTMLAttributes } from "react";

type Props = {
	onClick: () => void;
} & Pick<HTMLAttributes<HTMLButtonElement>, "aria-controls">;

export const CloseButton = (props: Props) => {
	return (
		<button
			className={clsx(
				"relative flex h-8 w-8 flex-col items-center justify-center gap-1.5 self-end overflow-hidden rounded-full md:hidden",
			)}
			aria-controls={props["aria-controls"]}
			aria-expanded={true}
			aria-label="Close menu"
			onClick={props.onClick}
		>
			{/* Abstract background elements */}
			<div className="absolute inset-0 -z-10">
				<div className="absolute -left-2 -top-2 h-6 w-6 rounded-full bg-blue-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
				<div className="absolute -bottom-2 -right-2 h-5 w-5 rounded-full bg-cyan-200 opacity-30 mix-blend-multiply blur-xl filter"></div>
			</div>

			{/* Gradient background */}
			<div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-500"></div>

			{/* Icon */}
			<XIcon className="relative z-10 h-5 w-5 shrink-0 text-white" aria-hidden />

			{/* Decorative accent */}
			<div className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-white/60"></div>
		</button>
	);
};
