import axios from "axios";
import toast from "react-hot-toast";
import { create } from "zustand";

const BASE_URL = import.meta.env.MODE === "developement" ? "http://localhost:3000": ""

export const useProductStore = create((set, get) => ({
	products: [],
	loading: false,
	error: null,
	currentProduct: null,

	formData: {
		name: "",
		price: "",
		image: "",
	},

	setFormData: (formData) => {
		set({ formData });
	},

	resetFormData: () => set({ formData: { name: "", price: "", image: "" } }),

	addProduct: async (e) => {
		e.preventDefault();
		set({ loading: true });

		try {
			const { formData } = get();
			await axios.post(`${BASE_URL}/api/products`, formData);
			await get().fetchProducts();
			get().resetFormData();
			toast.success("Product added succesfully");

			// close the modal
		} catch (err) {
			console.log("Terjadi error :", err);
			toast.error("Something went wrong!");
		} finally {
			set({ loading: false });
		}
	},

	fetchProducts: async () => {
		set({ loading: true });

		try {
			const response = await axios.get(`${BASE_URL}/api/products`);
			set({ error: null, products: response.data.data });
		} catch (err) {
			if (err.status === 429) {
				set({ error: "Rate limit!", products: [] });
			} else {
				set({ error: err.message, products: [] });
			}
		} finally {
			set({ loading: false });
		}
	},

	deleteProduct: async (id) => {
		set({ loading: true });
		try {
			await axios.delete(`${BASE_URL}/api/products/${id}`);
			set((prev) => ({
				products: prev.products.filter((product) => product.id !== id),
			}));
			toast.success("Product deleted succesfully");
		} catch (err) {
			console.log("Terjadi error :", err);
			set({ error: err.message });
			toast.error("Something went wrong");
		} finally {
			set({ loading: false });
		}
	},

	fetchProduct: async (id) => {
		set({ loading: true });

		try {
			const response = await axios.get(`${BASE_URL}/api/products/${id}`);
			set({
				currentProduct: response.data.data,
				error: null,
				formData: response.data.data,
			});
			
		} catch (err) {
			console.log("Error in fetchProduct function", err);
		} finally {
			set({ loading: false });
		}
		
	},

	updateProduct: async (id) => {
		set({loading: true})
		try {
			const {formData} = get()
			const response = await axios.put(`${BASE_URL}/api/products/${id}`, formData)
			set({currentProduct: response.data.data})
			toast.success("Product updated succesfully")
		} catch (err) {
			console.log("Error in updateProduct function",err)
			toast.error("Something went wrong")
		} finally{
			set({loading: false})
		}
	},
}));
