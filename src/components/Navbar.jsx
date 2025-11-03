import { Link } from "react-router-dom";

export function Navbar(){
    return(
        <nav className="bg-white text-gray-900 shadow-md fixed w-full top-0 z-10 transition">
            <div className="flex justify-between items-center h-16 px-4">
                <Link to="/" className="flex items-center py-4 px-2">
                  <span className="font-semibold text-lg">Portfolio</span>
                </Link>
            </div>
        </nav>
    );
}