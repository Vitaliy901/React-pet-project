import { Link } from 'react-router-dom'
import '../css/NavBar.css'

export function NavBar() {
    return (
            <div className="navbar">
                <Link to="/" className="nav-link">Store APP</Link>
                <div>
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/favourites" className="nav-link">Favourites</Link>
                </div>

            </div> 
    )
}

