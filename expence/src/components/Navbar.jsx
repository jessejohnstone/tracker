import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", backgroundColor: "#333", color: "white" }}>
      <Link to="/" style={{ marginRight: "15px", color: "white" }}>Dashboard</Link>
      <Link to="/expenses" style={{ marginRight: "15px", color: "white" }}>Expenses</Link>
      <Link to="/add" style={{ marginRight: "15px", color: "white" }}>Add Expense</Link>
      <Link to="/about" style={{ color: "white" }}>About</Link>
    </nav>
  );
}

export default Navbar;
