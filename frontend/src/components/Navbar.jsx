import { ShoppingBagIcon, ShoppingCart, ShoppingCartIcon } from "lucide-react";
import React from "react";
import { Link, useResolvedPath } from "react-router";
import ThemeSelector from "./ThemeSelector";
import { useProductStore } from "../store/useProductStore";

function Navbar() {
	const { pathname } = useResolvedPath();
	const isHomePage = pathname === "/";
	const {products} = useProductStore()

	return (
		<div className="bg-base-100 backdrop-blur-lg border-b border-base-content/10 sticky top-0 z-50">
			<div className="max-w-7xl mx-auto">
				<div className="navbar px-4 min-h-[4rem] justify-between">
					{/* LOGO */}
					<div className="flex-1 lg:flex-none">
						<Link
							to="/"
							className="hover:opacity-80 transition-opacity"
						>
							<div className="flex items-center gap-2">
								<ShoppingCartIcon className="size-9 text-primary" />
								<span
									className="font-semibold font-mono tracking-widest text-2xl bg-clip-text
								 text-transparent bg-gradient-to-r from-primary to-secondary"
								>
									RasyidamnStore
								</span>
							</div>
						</Link>
					</div>

					{/* RIGHT SECTION */}
					<div className="flex items-center gap-4">
						<ThemeSelector />

						{isHomePage && (
							<div className="indicator group">
								<div className="p-2 rounded-full group-hover:bg-secondary-content transition-colors z-10">
									<ShoppingBagIcon className="size-5 group-hover:text-secondary"/>
									<span className="badge badge-sm badge-info indicator-item z-50 select-none">
										{products.length}
									</span>
								</div>
							</div>
						)}

					</div>
				</div>
			</div>
		</div>
	);
}

export default Navbar;
