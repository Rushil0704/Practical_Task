import { useState, useEffect } from "react";
import { register } from "../features/authSlice";
import type { RootState } from "../store";
import { useAppDispatch, useAppSelector } from "../hooks";
import { useNavigate } from "react-router-dom";
export default function Register() {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	const { loading, error } = useAppSelector((state: RootState) => state.auth);
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [success, setSuccess] = useState(false);

	useEffect(() => {
		if (!loading && !error && success) {
			setTimeout(() => {
				navigate("/login");
			}, 1000);
		}
	}, [success, loading, error, navigate]);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		dispatch(register({ username, password })).then((action) => {
			if (action.type.endsWith("fulfilled")) {
				setSuccess(true);
			}
		});
	};

	return (
		<div className="flex items-center justify-center min-h-screen bg-gray-100">
			<form
				onSubmit={handleSubmit}
				className="bg-white p-8 rounded shadow-md w-80"
			>
				<h2 className="text-2xl font-bold mb-4">Register</h2>
				<input
					type="text"
					placeholder="Username"
					value={username}
					onChange={(e) => setUsername(e.target.value)}
					className="w-full p-2 mb-4 border rounded"
					required
				/>
				<input
					type="password"
					placeholder="Password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					className="w-full p-2 mb-4 border rounded"
					required
				/>
				<button
					type="submit"
					className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
					disabled={loading}
				>
					{loading ? "Registering..." : "Register"}
				</button>
				{error && <p className="text-red-500 mt-2">{error}</p>}
				{success && (
					<p className="text-green-500 mt-2">
						Registration successful! Redirecting to login...
					</p>
				)}
			</form>
		</div>
	);
}
