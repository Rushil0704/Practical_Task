import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "./hooks";
import { logout } from "./features/authSlice";

function App() {
	const { token } = useAppSelector((state) => state.auth);
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const handleLogout = () => {
		dispatch(logout());
		navigate("/login");
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex flex-col">
			<nav className="bg-white shadow-lg px-8 py-4 flex justify-between items-center sticky top-0 z-10">
				<div className="flex items-center gap-2">
					<img src="/vite.svg" alt="Logo" className="h-8 w-8" />
					<Link
						to="/"
						className="font-extrabold text-2xl text-blue-600 tracking-wide"
					>
						Todo App
					</Link>
				</div>
				<div className="flex gap-4 items-center">
					<Link
						to="/products"
						className="text-blue-600 hover:text-blue-700  transition"
					>
						Products
					</Link>
					{token ? (
						<button
							onClick={handleLogout}
							className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow transition"
						>
							Logout
						</button>
					) : (
						<>
							<Link
								to="/login"
								className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow transition"
							>
								Login
							</Link>
							<Link
								to="/register"
								className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow transition"
							>
								Register
							</Link>
						</>
					)}
				</div>
			</nav>
			<main className="flex-1 flex justify-center items-start py-8 px-2 sm:px-0">
				<div className="w-full max-w-3xl mx-auto">
					<Outlet />
				</div>
			</main>
			<footer className="bg-white text-center py-4 shadow-inner mt-auto text-gray-500 text-sm">
				&copy; {new Date().getFullYear()} Todo App. All rights reserved.
			</footer>
		</div>
	);
}

export default App;
