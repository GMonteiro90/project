import { NavLink } from "react-router";
import Hamburger from "../Hamburger/Hamburger";
import { useState } from "react";
import "./NavBar.css";

export function NavBar() {
	const [hamburgerOpen, setHamburgerOpen] = useState(false);

	const toggleHamburger = () => {
		setHamburgerOpen(!hamburgerOpen);
	};
	return (
		<nav className="navbar">
			<Hamburger onClick={toggleHamburger} />
			<div className={`nav-links ${hamburgerOpen ? "open" : ""}`}>
				<NavLink to="/">Home</NavLink>
				<NavLink to="/about">About</NavLink>
				<NavLink to="/contacts">Contacts</NavLink>
			</div>
		</nav>
	);
}
