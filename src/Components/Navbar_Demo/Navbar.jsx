import { FaCartPlus, FaHome, FaInfo, FaStore } from "react-icons/fa"
import "./navbar.css"
import { Link, NavLink } from "react-router-dom"


const Navbar = () => {

    const ActiveLink = ({ isActive }) => isActive ? 'text-danger' : ''

    return (
        <nav>
            <ul>
                <li>
                    <FaHome />
                    <NavLink to="/" className={ActiveLink}>Home</NavLink>
                </li>
                <li>
                    <FaInfo />
                    <NavLink to="/about" className={ActiveLink}>About</NavLink>
                </li>

                <li>
                    <FaStore />
                    <NavLink to="/products" className={ActiveLink}>Products</NavLink>
                </li>
                <li>
                    <FaCartPlus />
                    <NavLink to="/cart" className={ActiveLink}>Cart</NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar