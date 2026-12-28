import { useState } from "react"
import { Link } from "react-router-dom"
import { Search, Star, ShoppingCart } from "lucide-react"
import Data from "../Data"

function Product() {
  console.log(Data)

    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("All")

    const categories = ["All", ...new Set(Data.map((item) => item.category))]

    const filteredProducts = Data.filter((item) => {
        const matchSearch = item.name.toLowerCase().includes(search.toLowerCase())
        const matchCategory = category === "All" || item.category === category

        return matchSearch && matchCategory
    })

    return (
        <>

            {/* Hero Section */}
            <section className="bg-blue-950 text-white px-6 py-16 text-center">

                <p className="text-blue-400 font-semibold tracking-widest mb-4">
                    OUR COLLECTION
                </p>

                <h1 className="text-4xl md:text-5xl font-bold mb-5">
                    Our <span className="text-blue-400">Products</span>
                </h1>

                <p className="text-gray-300 max-w-2xl mx-auto leading-8">
                    Explore our collection of quality products
                    at affordable prices.
                </p>

            </section>


            {/* Products Section */}
            <section className="bg-gray-50 px-6 md:px-16 py-16">

                <div className="container mx-auto">

                    {/* Heading */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">

                        <div>
                            <h2 className="text-3xl font-bold text-blue-950">
                                All Products
                            </h2>

                            <p className="text-gray-500 mt-2">
                                Showing {filteredProducts.length} products
                            </p>
                        </div>


                        {/* Search */}
                        <div className="relative w-full md:w-80">

                            <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />

                            <input
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full border border-gray-300 bg-white rounded-lg pl-12 pr-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                            />

                        </div>

                    </div>


                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-3 mb-10">

                        {categories.map((item) => (

                            <button
                                key={item}
                                onClick={() => setCategory(item)}
                                className={`px-6 py-2 rounded-full font-medium transition duration-300 ${
                                    category === item
                                        ? "bg-blue-950 text-white shadow-lg"
                                        : "bg-white text-blue-950 border border-gray-200 hover:bg-blue-100"
                                }`}
                            >
                                {item}
                            </button>

                        ))}

                    </div>


                    {/* Product Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                        {filteredProducts.map((product) => (

                            <div
                                key={product.id}
                                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 group"
                            >

                                {/* Image */}
                                <div className="relative overflow-hidden">

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                                    />

                                    <span className="absolute top-4 left-4 bg-blue-950 text-white text-xs font-semibold px-3 py-2 rounded-full">
                                        {product.category}
                                    </span>

                                </div>


                                {/* Product Details */}
                                <div className="p-5">

                                    <div className="flex justify-between items-center mb-3">

                                        <span className="flex items-center gap-1 text-yellow-500 font-semibold">
                                            <Star size={17} fill="currentColor" />
                                            {product.rating}
                                        </span>

                                        <span className="text-gray-400 text-sm">
                                            #{product.id}
                                        </span>

                                    </div>


                                    <h3 className="text-xl font-bold text-blue-950 mb-3">
                                        {product.name}
                                    </h3>


                                    <p className="text-gray-500 text-sm leading-6 min-h-12">
                                        {product.description}
                                    </p>


                                    {/* Price and Button */}
                                    <div className="flex justify-between items-center mt-5">

                                        <div>
                                            <p className="text-gray-400 text-xs">
                                                Price
                                            </p>

                                            <h2 className="text-2xl font-bold text-blue-600">
                                                ${product.price}
                                            </h2>
                                        </div>


                                        <Link to={`/product/${product.id}`}>
                                            <button className="bg-blue-950 hover:bg-blue-700 text-white px-4 py-3 rounded-lg flex items-center gap-2 transition duration-300">
                                                <ShoppingCart size={18} />
                                                View
                                            </button>
                                        </Link>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>


                    {/* No Products */}
                    {filteredProducts.length === 0 && (

                        <div className="text-center py-20">

                            <div className="text-6xl mb-5">
                                🔍
                            </div>

                            <h2 className="text-2xl font-bold text-blue-950">
                                No Products Found
                            </h2>

                            <p className="text-gray-500 mt-3">
                                Try searching for another product.
                            </p>

                            <button
                                onClick={() => {
                                    setSearch("")
                                    setCategory("All")
                                }}
                                className="mt-6 bg-blue-950 text-white px-7 py-3 rounded-lg hover:bg-blue-700 transition"
                            >
                                Clear Filters
                            </button>

                        </div>

                    )}

                </div>

            </section>

        </>
    )
}

export default Product