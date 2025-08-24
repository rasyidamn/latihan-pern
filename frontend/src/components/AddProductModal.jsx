import React from "react";
import { useProductStore } from "../store/useProductStore";
import {
	DollarSignIcon,
	ImageIcon,
	Package2Icon,
	PlusCircleIcon,
} from "lucide-react";
import { Toaster } from "react-hot-toast";

function AddProductModal() {
	const { addProduct, formData, setFormData, loading } = useProductStore();

	return (
		<dialog id="addProductModal" className="modal">
			<div className="modal-box">
				{/* Gunakan satu form untuk seluruh konten modal.
                  - method="dialog" akan membuat tombol di dalamnya (seperti Cancel & X) otomatis menutup modal.
                  - onSubmit akan dijalankan HANYA jika tombol dengan type="submit" ditekan.
                */}
				<form
					method="dialog"
					onSubmit={addProduct}
					className="space-y-4"
				>
					{/* Tombol close (X) sekarang menjadi bagian dari form utama */}
					<button
						className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
						type="button"
						onClick={() => document.getElementById("addProductModal").close()}
					>
						X
					</button>

					<h3 className="font-bold text-xl">Add new product</h3>

					{/* Product name input */}
					<fieldset className="fieldset">
						<legend className="fieldset-label text-base">
							Product Name
						</legend>
						<label className="input focus-within:outline-none focus-within:border-secondary/50 w-full">
							<Package2Icon className="size-5" />
							<input
								type="text"
								placeholder="Enter product name"
								value={formData.name}
								onChange={(e) =>
									setFormData({
										...formData,
										name: e.target.value,
									})
								}
								required // Tambahkan validasi dasar
							/>
						</label>
					</fieldset>

					{/* Product price input */}
					<fieldset className="fieldset">
						<legend className="fieldset-label text-base">
							Price
						</legend>
						<label className="input focus-within:outline-none focus-within:border-secondary/50 w-full">
							<DollarSignIcon className="size-5" />
							<input
								type="number"
								min="0"
								placeholder="0.00"
								value={formData.price}
								onChange={(e) =>
									setFormData({
										...formData,
										price: e.target.value,
									})
								}
								required
							/>
						</label>
					</fieldset>

					{/* Image input */}
					<fieldset className="fieldset">
						<legend className="fieldset-label text-base">
							Image Link
						</legend>
						<label className="input focus-within:outline-none focus-within:border-secondary/50 w-full">
							<ImageIcon className="size-5" />
							<input
								type="text"
								placeholder="https://example.com/image.jpg"
								value={formData.image}
								onChange={(e) =>
									setFormData({
										...formData,
										image: e.target.value,
									})
								}
								required
							/>
						</label>
					</fieldset>

					{/* Modal Actions */}
					<div className="modal-action mt-6">
						{/* Tombol ini akan menutup modal karena berada di form[method="dialog"] */}
						<button
							type="button"
							className="btn btn-outline btn-warning"
							onClick={() =>
								document
									.getElementById("addProductModal")
									.close()
							}
						>
							Cancel
						</button>

						{/* Tombol ini akan trigger onSubmit DAN menutup modal */}
						<button
							type="submit"
							className="btn btn-secondary" // Hapus "disabled:" dari className
							disabled={
								!formData.name ||
								!formData.price ||
								!formData.image ||
								loading
							}
						>
							{loading ? (
								<span className="loading loading-spinner loading-sm" />
							) : (
								<>
									<PlusCircleIcon className="size-5" />
									Add Product
								</>
							)}
						</button>
					</div>
				</form>
			</div>

			{/* Backdrop untuk menutup modal (tidak perlu diubah) */}
			<form method="dialog" className="modal-backdrop backdrop-blur-sm">
				<button>close</button>
			</form>
			<Toaster />
		</dialog>
	);
}

export default AddProductModal;
