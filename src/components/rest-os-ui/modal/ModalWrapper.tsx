"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

type Props = {
	open: boolean;
	setOpen: (open: boolean) => void;
	children: ReactNode;
	contentClassName?: string;
};

export function ModalWrapper({ open, setOpen, children, contentClassName }: Props) {
	useEffect(() => {
		const html = document.documentElement;
		if (!open) {
			html.classList.remove("modal-lock");
			return;
		}
		html.classList.add("modal-lock");

		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};

		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("keydown", onKeyDown);
			html.classList.remove("modal-lock");
		};
	}, [open, setOpen]);

	if (typeof document === "undefined") return null;

	return createPortal(
		<AnimatePresence mode="wait">
			{open && (
				<motion.div
					key="modal-backdrop"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.2 }}
					className="fixed top-0 left-0 bottom-0 w-[100vw] z-[99] overflow-y-scroll bg-black/40 flex flex-col items-center"
					onClick={() => setOpen(false)}
				>
					{/* Content Wrapper:
             We use py-12 to give the modal space at top/bottom when scrolling 
          */}
					<div className="flex min-h-full w-full items-start justify-center p-4 md:py-20 pointer-events-none">
						<motion.div
							initial={{ opacity: 0, scale: 0.98, y: 10 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.98, y: 10 }}
							transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
							/* pointer-events-auto allows interaction with the modal itself */
							className={`relative w-full max-w-[610px] rounded-2xl bg-white shadow-2xl shadow-black/10 dark:bg-zinc-900 dark:shadow-black/60 pointer-events-auto my-auto ${contentClassName ?? ""}`}
							onClick={(e: React.MouseEvent) => e.stopPropagation()}
						>
							{children}
						</motion.div>
					</div>
				</motion.div>
			)}
		</AnimatePresence>,
		document.body,
	);
}
