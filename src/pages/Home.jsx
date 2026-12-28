import { Link } from "react-router-dom"
import Data from "../Data"

function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="bg-blue-950 text-white px-6 md:px-16 py-20">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-12">

                    <div className="md:w-1/2">
                        <p className="text-blue-400 font-semibold mb-4 tracking-widest">
                            WELCOME TO OUR STORE
                        </p>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                            Discover Your
                            <span className="text-blue-400"> Favorite </span>
                            Products
                        </h1>

                        <p className="text-gray-300 text-lg mb-8 leading-8">
                            Shop the latest products with amazing quality
                            and affordable prices. Find everything you need
                            in one place.
                        </p>

                        <Link to="/product">
                            <button className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold transition duration-300 shadow-lg">
                                Shop Now →
                            </button>
                        </Link>
                    </div>

                    <div className="md:w-1/2">
                        <img
                            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
                            alt="E-commerce Shopping"
                            className="w-full h-80 md:h-96 object-cover rounded-2xl shadow-2xl"
                        />
                    </div>

                </div>
            </section>


            {/* Categories Section */}
            <section className="px-6 md:px-16 py-16 bg-gray-50">

                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-blue-950">
                        Shop By Category
                    </h2>
                    <p className="text-gray-500 mt-3">
                        Explore our popular product categories
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">

                    <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-2 transition duration-300">
                        <div className="text-5xl mb-4">💻</div>
                        <h3 className="text-xl font-bold text-blue-950">
                            Electronics
                        </h3>
                        <p className="text-gray-500 mt-2">
                            Latest electronic products
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-2 transition duration-300">
                        <div className="text-5xl mb-4">👟</div>
                        <h3 className="text-xl font-bold text-blue-950">
                            Fashion
                        </h3>
                        <p className="text-gray-500 mt-2">
                            Modern fashion collections
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-2 transition duration-300">
                        <div className="text-5xl mb-4">⌚</div>
                        <h3 className="text-xl font-bold text-blue-950">
                            Accessories
                        </h3>
                        <p className="text-gray-500 mt-2">
                            Stylish everyday accessories
                        </p>
                    </div>

                </div>
            </section>


            {/* Featured Products */}
            <section className="px-6 md:px-16 py-16">

                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-blue-950">
                            Featured Products
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Discover our best selling products
                        </p>
                    </div>

                    <Link to="/product" className="text-blue-600 font-semibold hover:text-blue-800 transition">
                        View All →
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {Data.slice(0, 4).map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition duration-300"
                        >

                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-52 object-cover"
                            />

                            <div className="p-5">

                                <p className="text-sm text-blue-500 font-medium">
                                    {product.category}
                                </p>

                                <h3 className="text-lg font-bold text-blue-950 mt-2">
                                    {product.name}
                                </h3>

                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-xl font-bold text-blue-600">
                                        ${product.price}
                                    </span>

                                    <span className="text-yellow-500">
                                        ★ {product.rating}
                                    </span>
                                </div>

                                <Link to="/product">
                                    <button className="w-full bg-blue-950 hover:bg-blue-700 text-white py-3 rounded-lg mt-5 transition duration-300">
                                        View Product
                                    </button>
                                </Link>

                            </div>
                        </div>
                    ))}

                </div>
            </section>


            {/* Why Choose Us */}
            <section className="bg-blue-950 text-white px-6 md:px-16 py-16">

                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold">
                        Why Choose Us?
                    </h2>
                    <p className="text-gray-300 mt-3">
                        We provide the best shopping experience
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

                    <div>
                        <div className="text-5xl mb-4">🚚</div>
                        <h3 className="text-xl font-bold mb-3">
                            Fast Delivery
                        </h3>
                        <p className="text-gray-300">
                            Get your products delivered quickly and safely.
                        </p>
                    </div>

                    <div>
                        <div className="text-5xl mb-4">⭐</div>
                        <h3 className="text-xl font-bold mb-3">
                            Best Quality
                        </h3>
                        <p className="text-gray-300">
                            We offer quality products at affordable prices.
                        </p>
                    </div>

                    <div>
                        <div className="text-5xl mb-4">💬</div>
                        <h3 className="text-xl font-bold mb-3">
                            24/7 Support
                        </h3>
                        <p className="text-gray-300">
                            Our team is always ready to help you.
                        </p>
                    </div>

                </div>
            </section>


            {/* Newsletter */}
            <section className="px-6 py-16 text-center bg-gray-50">

                <h2 className="text-3xl font-bold text-blue-950">
                    Stay Updated!
                </h2>

                <p className="text-gray-500 mt-3 mb-7">
                    Discover new products and special offers.
                </p>

                <Link to="/product">
                    <button className="bg-blue-950 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition duration-300">
                        Explore Products →
                    </button>
                </Link>

            </section>

        </>
    )
}

export default Home