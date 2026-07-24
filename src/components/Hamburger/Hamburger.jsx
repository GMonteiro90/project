import "./Hamburger.css";

function Hamburger({ onClick }) {
	return (
		<div className="hamburger" onClick={onClick}>
			<div className="burger burger1" />
			<div className="burger burger2" />
			<div className="burger burger3" />
		</div>
	);
}

export default Hamburger;
