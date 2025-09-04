import { useState, useEffect } from "react";
import { login } from "../features/authSlice";
import type { RootState } from "../store";
import { useAppDispatch, useAppSelector } from "../hooks";
import { useNavigate } from "react-router-dom";
export default function Login() {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	const { loading, error, token } = useAppSelector(
		(state: RootState) => state.auth
	);
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [success, setSuccess] = useState(false);

	useEffect(() => {
		if (token) {
			setSuccess(true);
			setTimeout(() => {
				navigate("/products");
			}, 1000);
		}
	}, [token, navigate]);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		dispatch(login({ username, password }));
	};

	return (
		<div className="flex items-center justify-center min-h-screen bg-gray-100">
			<form
				onSubmit={handleSubmit}
				className="bg-white p-8 rounded shadow-md w-100"
			>
				<h2 className="text-2xl font-bold mb-4">Login</h2>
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
					className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
					disabled={loading}
				>
					{loading ? "Logging in..." : "Login"}
				</button>
				{error && <p className="text-red-500 mt-2">{error}</p>}
				{success && (
					<p className="text-green-500 mt-2">
						Login successful! Redirecting...
					</p>
				)}
			</form>
		</div>
	);
}
