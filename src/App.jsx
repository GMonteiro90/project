import Home from "./pages/Home";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import { Routes, Route } from "react-router";
import { NavBar } from "./components/Navbar/NavBar";

import "./App.css";

function App() {
	return (
		<>
			<NavBar />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/contacts" element={<Contacts />} />
				<Route path="/about" element={<About />} />
			</Routes>
		</>
	);
}

export default App;
