import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../style/navbar.css";

function Navbar() {
  return (
    <nav className=" nav">
      <Link to="/"> login </Link>
     
      <Link to="/addtodo" className=" btn btn-primary">
        {" "}
        add
      </Link>
    </nav>
  );
}
export default Navbar;
