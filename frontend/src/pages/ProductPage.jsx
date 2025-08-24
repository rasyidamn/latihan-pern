import React from "react";
import { useProductStore } from "../store/useProductStore";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";
import { ArrowLeftIcon, SaveIcon, TrashIcon } from "lucide-react";

function ProductPage() {
	const {
		products,
		loading,
		error,
		currentProduct,
		formData,
		setFormData,
		resetFormData,
		addProduct,
		fetchProducts,
		deleteProduct,
		fetchProduct,
		updateProduct,
	} = useProductStore();

	const navigate = useNavigate();
	const { id } = useParams();

	useEffect(() => {
		fetchProduct(id);
	}, [fetchProduct, id]);

  const handleDelete = async () => {
    if(window.confirm("Are you sure you want to delete this product?")){

      await deleteProduct(id)
      navigate("/")
    }
  }

	if (loading) {
		return (
			<div className="flex justify-center items-center min-h-screen">
				<div className="loading loading-spinner loading-lg" />
			</div>
		);
	}

	if (error) {
		return (
			<div className="container mx-auto px-4 py-8">
				<div className="alert alert-error">{error}</div>
			</div>
		);
	}

	console.log(currentProduct);

	return (
		<div className="container mx-auto  px-4  py-8 max-w-4xl">
			<button
				onClick={() => navigate("/")}
				className="btn btn-ghost mb-8 hover:text-secondary"
			>
				<ArrowLeftIcon className="size-6" />
				<span>Back to Products</span>
			</button>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
				{/* Product Image */}
				<div className="rounded-lg overflow-hidden shadow-lg bg-base-100">
					<img
						src={currentProduct?.image}
						alt={currentProduct?.name}
						className="w-full h-full object-cover"
					/>
				</div>

				<div className="card bg-base-100 shadow-lg">
					<div className="card-body">
						<h2 className="card-title text-2xl mb-6">
							Edit Product{" "}
						</h2>
						<form
							onSubmit={(e) => {
								e.preventDefault();
								updateProduct(id);
							}}
							className="space-y-4"
						>
							{/* Product Name */}
							<fieldset className="fieldset">
								<label
									className="fieldset-label text-base"
									htmlFor="nameInput"
								>
									Product Name
								</label>
								<input
									id="nameInput"
									type="text"
									className="input focus-within:outline-none focus-within:border-2 focus-within:border-secondary/50 w-full "
									placeholder="Enter product name"
									value={formData.name}
									onChange={(e) => {
										e.preventDefault();
										setFormData({
											...formData,
											name: e.target.value,
										});
									}}
								/>
							</fieldset>

							{/* Product Price */}
							<fieldset className="fieldset">
								<label
									className="fieldset-label text-base"
									htmlFor="priceInput"
								>
									Price
								</label>
								<input
									id="priceInput"
									type="number"
									className="input focus-within:outline-none focus-within:border-2 focus-within:border-secondary/50 w-full"
									placeholder="0.00"
									min={0}
									value={formData.price}
									onChange={(e) => {
										e.preventDefault();
										setFormData({
											...formData,
											price: e.target.value,
										});
									}}
								/>
							</fieldset>

							{/* Product Image */}
							<fieldset className="fieldset">
								<label
									className="label text-base"
									htmlFor="imageInput"
								>
									Product Name
								</label>
								<input
									id="imageInput"
									type="text"
									className="input focus-within:outline-none focus-within:border-2 focus-within:border-secondary/50 w-full "
									placeholder="https://example.com/image.jpg"
									value={formData.image}
									onChange={(e) => {
										e.preventDefault();
										setFormData({
											...formData,
											image: e.target.value,
										});
									}}
								/>
							</fieldset>

							{/* Form Actions */}
							<div className="flex justify-between mt-8">
								<button type="button" className="btn btn-error" onClick={handleDelete}>
									<TrashIcon className="size-4 mr-2" />
									Delete Product
								</button>

								<button
									type="submit"
									className="btn btn-primary"
                  disabled={loading || !formData.name || !formData.price || !formData.image}
								>
                  {loading ? (
                    <span className="loading loading-spinner loading-sm" />
                  ) : (
                      <>
                      <SaveIcon className="size-4 mr-2" />
                      Save Changes
                      </>
                    )
                  }
                </button>
							</div>
						</form>
					</div>
				</div>
			</div>
		</div>
	);
}

export default ProductPage;
