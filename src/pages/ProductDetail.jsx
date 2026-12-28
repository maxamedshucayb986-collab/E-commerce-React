import { Link, useParams } from "react-router-dom"
import { Star, ShoppingCart, ArrowLeft, CheckCircle } from "lucide-react"
import Data from "../Data"

function ProductDetail() {

    const { id } = useParams()

    const product = Data.find((item) => item.id === Number(id))

    // Product Not Found
    if (!product) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 px-6">

                <h1 className="text-4xl font-bold text-blue-950 mb-4">
                    Product Not Found
                </h1>

                <p className="text-gray-500 mb-7">
                    Sorry, this product does not exist.
                </p>

                <Link
                    to="/product"
                    className="bg-blue-950 text-white px-7 py-3 rounded-lg hover:bg-blue-700 transition"
                >
                    Back To Products
                </Link>

            </div>
        )
    }

    return (
        <>

            {/* Hero Section */}
            <section className="bg-blue-950 text-white px-6 py-12">

                <div className="container mx-auto">

                    <Link
                        to="/product"
                        className="flex items-center gap-2 text-blue-300 hover:text-white transition mb-6"
                    >
                        <ArrowLeft size={20} />
                        Back To Products
                    </Link>

                    <h1 className="text-3xl md:text-5xl font-bold">
                        Product <span className="text-blue-400">Details</span>
                    </h1>

                    <p className="text-gray-300 mt-3">
                        Discover more about your selected product.
                    </p>

                </div>

            </section>


            {/* Product Detail Section */}
            <section className="bg-gray-50 px-6 md:px-16 py-16">

                <div className="container mx-auto">

                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-10 p-6 md:p-10">

                        {/* Product Image */}
                        <div className="bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center">

                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-80 'md:h-[450px] object-cover hover:scale-105 transition duration-500"
                            />

                        </div>


                        {/* Product Information */}
                        <div className="flex flex-col justify-center">

                            <span className="bg-blue-100 text-blue-700 font-semibold text-sm px-4 py-2 rounded-full w-fit mb-5">
                                {product.category}
                            </span>


                            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-5">
                                {product.name}
                            </h2>


                            {/* Rating */}
                            <div className="flex items-center gap-2 mb-5">

                                <div className="flex text-yellow-500">
                                    <Star size={20} fill="currentColor" />
                                </div>

                                <span className="font-bold text-blue-950">
                                    {product.rating}
                                </span>

                                <span className="text-gray-400">
                                    Customer Rating
                                </span>

                            </div>


                            {/* Description */}
                            <p className="text-gray-600 leading-8 mb-7">
                                {product.description}
                            </p>


                            {/* Price */}
                            <div className="border-y border-gray-200 py-6 mb-7">

                                <p className="text-gray-500 mb-2">
                                    Product Price
                                </p>

                                <h2 className="text-4xl font-bold text-blue-600">
                                    ${product.price}
                                </h2>

                            </div>


                            {/* Product Features */}
                            <div className="space-y-4 mb-8">

                                <div className="flex items-center gap-3 text-gray-600">
                                    <CheckCircle className="text-green-500" size={20} />
                                    Quality Product
                                </div>

                                <div className="flex items-center gap-3 text-gray-600">
                                    <CheckCircle className="text-green-500" size={20} />
                                    Affordable Price
                                </div>

                                <div className="flex items-center gap-3 text-gray-600">
                                    <CheckCircle className="text-green-500" size={20} />
                                    Customer Satisfaction
                                </div>

                            </div>


                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4">

                                <Link
                                    to="/product"
                                    className="flex-1 bg-blue-950 hover:bg-blue-700 text-white text-center py-4 rounded-lg font-semibold transition duration-300"
                                >
                                    <span className="flex items-center justify-center gap-2">
                                        <ShoppingCart size={20} />
                                        Continue Shopping
                                    </span>
                                </Link>

                                <Link
                                    to="/contact"
                                    className="flex-1 border-2 border-blue-950 text-blue-950 hover:bg-blue-950 hover:text-white text-center py-4 rounded-lg font-semibold transition duration-300"
                                >
                                    Contact Us
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* Related Products */}
            <section className="px-6 md:px-16 py-16">

                <div className="container mx-auto">

                    <h2 className="text-3xl font-bold text-blue-950 mb-3">
                        Related Products
                    </h2>

                    <p className="text-gray-500 mb-10">
                        You may also like these products.
                    </p>


                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

                        {Data.filter(
                            (item) =>
                                item.category === product.category &&
                                item.id !== product.id
                        )
                        .slice(0, 4)
                        .map((item) => (

                            <Link
                                to={`/product/${item.id}`}
                                key={item.id}
                                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition duration-300"
                            >

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-48 object-cover"
                                />

                                <div className="p-5">

                                    <p className="text-blue-500 text-sm mb-2">
                                        {item.category}
                                    </p>

                                    <h3 className="font-bold text-blue-950 text-lg">
                                        {item.name}
                                    </h3>

                                    <div className="flex justify-between items-center mt-4">

                                        <span className="text-xl font-bold text-blue-600">
                                            ${item.price}
                                        </span>

                                        <span className="text-yellow-500 flex items-center gap-1">
                                            <Star size={16} fill="currentColor" />
                                            {item.rating}
                                        </span>

                                    </div>

                                </div>

                            </Link>

                        ))}

                    </div>

                </div>

            </section>

        </>
    )
}

export default ProductDetail