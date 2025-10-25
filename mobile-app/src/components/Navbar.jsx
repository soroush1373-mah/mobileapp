import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";
const ROUTES = {
  HOME: "/",
  LOGIN: "./login",
  REGISTER: "./register",
};
function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light navbar-rtl">
      <div className="container-fluid">
        <Link className="navbar-brand" to={ROUTES.HOME}>
          سایت موبایل
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to={ROUTES.LOGIN}>
                ورود
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to={ROUTES.REGISTER}>
                ثبت نام
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
