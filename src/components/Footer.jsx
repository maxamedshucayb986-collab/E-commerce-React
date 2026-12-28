function Footer() {
    return (
        <>
            <footer className="bg-blue-950 text-white pt-12 pb-5 mt-10">

                <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

                    {/* Logo */}
                    <div>
                        <h1 className="text-3xl font-bold mb-4">
                            E-commerce
                        </h1>
                        <p className="text-gray-300 leading-7">
                            Welcome to our E-commerce website.
                            Discover quality products at affordable prices.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h2 className="text-xl font-bold mb-5">
                            Quick Links
                        </h2>
                        <ul className="space-y-3 text-gray-300">
                            <li><a href="/" className="hover:text-blue-400 transition">Home</a></li>
                            <li><a href="/about" className="hover:text-blue-400 transition">About</a></li>
                            <li><a href="/product" className="hover:text-blue-400 transition">Product</a></li>
                            <li><a href="/contact" className="hover:text-blue-400 transition">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h2 className="text-xl font-bold mb-5">
                            Our Services
                        </h2>
                        <ul className="space-y-3 text-gray-300">
                            <li>Online Shopping</li>
                            <li>Fast Delivery</li>
                            <li>Quality Products</li>
                            <li>Customer Support</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h2 className="text-xl font-bold mb-5">
                            Contact Us
                        </h2>
                        <ul className="space-y-3 text-gray-300">
                            <li>📍 Mogadishu, Somalia</li>
                            <li>📞 +252 61 0000000</li>
                            <li>✉️ info@ecommerce.com</li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="border-t border-blue-800 mt-10 pt-5 text-center px-4">
                    <p className="text-gray-400 text-sm">
                        © 2026 E-commerce. All Rights Reserved.
                    </p>
                    <p className="text-gray-500 text-sm mt-2">
                        Designed with ❤️ for better shopping experience.
                    </p>
                </div>

            </footer>
        </>
    )
}

export default Footer