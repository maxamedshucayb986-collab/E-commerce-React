import { Link } from "react-router-dom"
import { CiMenuBurger } from "react-icons/ci";
import { useState } from "react";

function Header() {
    const [Menu, SetMenu] = useState(false)

    return <>
        <div className="bg-blue-950 text-white px-6 py-4 shadow-lg relative">

            <div className="flex justify-between items-center">

                {/* Logo */}
                <h1 className="font-bold text-3xl tracking-wide">
                    E-commerce
                </h1>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-12 items-center font-medium">
                    <li><Link className="hover:text-blue-400 transition duration-300" to="/">Home</Link></li>
                    <li><Link className="hover:text-blue-400 transition duration-300" to="/about">About</Link></li>
                    <li><Link className="hover:text-blue-400 transition duration-300" to="/product">Product</Link></li>
                    <li><Link className="hover:text-blue-400 transition duration-300" to="/contact">Contact</Link></li>
                </ul>

                {/* Mobile Icon */}
                <CiMenuBurger
                    className="md:hidden text-4xl cursor-pointer hover:text-blue-400 transition"
                    onClick={() => SetMenu(!Menu)}
                />

            </div>

            {/* Mobile Menu */}
            {
                Menu && (
                    <ul className="md:hidden absolute top-full left-0 w-full bg-blue-950 shadow-xl border-t border-blue-800 py-5 px-6 flex flex-col gap-5 z-50 animate-in">

                        <li>
                            <Link onClick={() => SetMenu(false)} className="block hover:bg-blue-900 hover:text-blue-400 px-4 py-3 rounded-lg transition" to="/">
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link onClick={() => SetMenu(false)} className="block hover:bg-blue-900 hover:text-blue-400 px-4 py-3 rounded-lg transition" to="/about">
                                About
                            </Link>
                        </li>

                        <li>
                            <Link onClick={() => SetMenu(false)} className="block hover:bg-blue-900 hover:text-blue-400 px-4 py-3 rounded-lg transition" to="/product">
                                Product
                            </Link>
                        </li>

                        <li>
                            <Link onClick={() => SetMenu(false)} className="block hover:bg-blue-900 hover:text-blue-400 px-4 py-3 rounded-lg transition" to="/contact">
                                Contact
                            </Link>
                        </li>

                    </ul>
                )
            }

        </div>
    </>
}

export default Header