import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import type { RootState } from "../store";
import {
	fetchProducts,
	createProduct,
	updateProduct,
	deleteProduct,
	type Product,
} from "../features/productsSlice";

export default function Products() {
	const dispatch = useAppDispatch();
	const { products, loading, error } = useAppSelector(
		(state: RootState) => state.products
	);
	const { token } = useAppSelector((state: RootState) => state.auth);

	// Form state for create/edit
	const [form, setForm] = useState<{
		title: string;
		price: string;
		category: string;
	}>({
		title: "",
		price: "",
		category: "",
	});
	const [editId, setEditId] = useState<number | null>(null);

	useEffect(() => {
		dispatch(fetchProducts());
	}, [dispatch]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (editId) {
			dispatch(
				updateProduct({
					id: editId,
					...form,
					price: Number(form.price),
				} as Product)
			);
		} else {
			dispatch(
				createProduct({
					title: form.title,
					price: Number(form.price),
					category: form.category,
				})
			);
		}
		setForm({ title: "", price: "", category: "" });
		setEditId(null);
	};

	const handleEdit = (product: Product) => {
		setForm({
			title: product.title,
			price: String(product.price),
			category: product.category,
		});
		setEditId(product.id);
	};

	const handleDelete = (id: number) => {
		dispatch(deleteProduct(id));
	};

	return (
		<div>
			<h2 className="text-xl font-bold mb-2">Product List</h2>
			{loading && <p>Loading...</p>}
			{error && <p className="text-red-500">{error}</p>}

			{token ? (
				<form
					onSubmit={handleSubmit}
					className="mb-4 flex gap-1 flex-wrap items-end"
				>
					<input
						name="title"
						value={form.title}
						onChange={handleChange}
						placeholder="Title"
						className="border p-2 rounded"
						required
					/>
					<input
						name="price"
						value={form.price}
						onChange={handleChange}
						placeholder="Price"
						type="number"
						className="border p-2 rounded"
						required
					/>
					<input
						name="category"
						value={form.category}
						onChange={handleChange}
						placeholder="Category"
						className="border p-2 rounded"
						required
					/>
					<button
						type="submit"
						className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
					>
						{editId ? "Update" : "Add"} Product
					</button>
					{editId && (
						<button
							type="button"
							className="bg-gray-200 text-white px-2 py-2 rounded hover:bg-gray-300"
							onClick={() => {
								setEditId(null);
								setForm({ title: "", price: "", category: "" });
							}}
						>
							Cancel
						</button>
					)}
				</form>
			) : (
				<p className="text-lg font-bold text-center">
					Please Login for show CRUD Operation
				</p>
			)}

			<table className="min-w-full bg-white border">
				<thead>
					<tr>
						<th className="border px-3 py-2">ID</th>
						<th className="border px-3 py-2">Title</th>
						<th className="border px-3 py-2">Price</th>
						<th className="border px-3 py-2">Category</th>
						<th className="border px-3 py-2">Actions</th>
					</tr>
				</thead>
				<tbody>
					{products.map((product: Product) => (
						<tr key={product.id}>
							<td className="border px-3 py-2">{product.id}</td>
							<td className="border px-3 py-2">
								{product.title}
							</td>
							<td className="border px-3 py-2">
								${product.price}
							</td>
							<td className="border px-3 py-2">
								{product.category}
							</td>
							<td className="border px-3 py-2">
								{token && (
									<>
										<button
											className="bg-yellow-600 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-800 cursor-pointer"
											onClick={() => handleEdit(product)}
										>
											Edit
										</button>
										<button
											className="bg-red-800 text-white px-2 py-1 rounded hover:bg-red-900 cursor-pointer"
											onClick={() =>
												handleDelete(product.id)
											}
										>
											Delete
										</button>
									</>
								)}
							</td>
						</tr>
					))}
				</tbody>
			</table>
			<p className="mt-4">Total Products: {products.length}</p>
		</div>
	);
}
