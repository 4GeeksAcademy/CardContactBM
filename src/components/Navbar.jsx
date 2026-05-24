import { Link } from "react-router-dom";

export const Navbar = () => {

	return (
		<nav className="navbar navbar-light bg-light d-flex justify-content-end m-2">
				<div className="ml-auto ">
					<Link to="/addcontact">
						<button className="btn btn-success">Add New Contact</button>
					</Link>
				</div>
		</nav>
	);
};