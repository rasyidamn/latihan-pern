import { EditIcon, Trash2Icon } from "lucide-react";
import React from "react";
import { Link } from "react-router";
import { useProductStore } from "../store/useProductStore";

function ProductCard({ product }) {
	console.log(product);
   const {deleteProduct} = useProductStore()
	return (
		<div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300">
			{/* Gambar Produk */}
			<figure className="">
				<img
					src={product.image}
					alt={product.name}
					className="aspect-video w-full h-full object-cover"
				/>
			</figure>

			{/* Deskripsi Produk */}
			<div className="card-body">
				<h2 className="card-title text-lg font-semibold">
					{product.name}
				</h2>
				<p className="text-2xl font-bold text-primary">
					${Number(product.price).toFixed(2)}
				</p>

				{/* Card Action */}
				<div className="card-actions justify-end mt-4">
					<Link
						to={`/product/${product.id}`}
						className="btn btn-sm btn-info btn-soft"
					>
						<EditIcon className="size-4" />
					</Link>

					<button className="btn btn-sm btn-error btn-soft" onClick={() => deleteProduct(product.id)}>
						<Trash2Icon className="size-4" />
					</button>
				</div> 
			</div>
		</div>
	);
}

export default ProductCard;
