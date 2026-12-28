import { Link } from "react-router-dom"

function About() {
    return (
        <>

            {/* Hero Section */}
            <section className="bg-blue-950 text-white px-6 md:px-16 py-20">

                <div className="container mx-auto text-center">

                    <p className="text-blue-400 font-semibold tracking-widest mb-4">
                        ABOUT OUR COMPANY
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        About <span className="text-blue-400">E-commerce</span>
                    </h1>

                    <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-8">
                        We are passionate about making online shopping
                        easier, faster and more enjoyable for everyone.
                    </p>

                </div>

            </section>


            {/* About Us */}
            <section className="px-6 md:px-16 py-20">

                <div className="container mx-auto flex flex-col md:flex-row items-center gap-14">

                    <div className="md:w-1/2">

                        <img
                            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"
                            alt="Online Shopping"
                            className="w-full h-80 md:h-96 object-cover rounded-2xl shadow-xl hover:scale-105 transition duration-500"
                        />

                    </div>

                    <div className="md:w-1/2">

                        <p className="text-blue-600 font-bold tracking-widest mb-3">
                            WHO WE ARE
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-6">
                            Making Shopping Better For Everyone
                        </h2>

                        <p className="text-gray-600 leading-8 mb-5">
                            E-commerce is an online shopping platform
                            designed to help customers discover and
                            purchase their favorite products easily.
                        </p>

                        <p className="text-gray-600 leading-8 mb-7">
                            Our goal is to provide quality products,
                            affordable prices and a convenient shopping
                            experience for every customer.
                        </p>

                        <Link to="/product">
                            <button className="bg-blue-950 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition duration-300 shadow-md">
                                Explore Products →
                            </button>
                        </Link>

                    </div>

                </div>

            </section>


            {/* Mission & Vision */}
            <section className="bg-gray-50 px-6 md:px-16 py-20">

                <div className="container mx-auto">

                    <div className="text-center mb-12">

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
                            Our Mission & Vision
                        </h2>

                        <p className="text-gray-500 mt-3">
                            What drives us every day
                        </p>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                        <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">

                            <div className="text-5xl mb-5">
                                🎯
                            </div>

                            <h3 className="text-2xl font-bold text-blue-950 mb-4">
                                Our Mission
                            </h3>

                            <p className="text-gray-600 leading-8">
                                Our mission is to make online shopping
                                simple, affordable and accessible by
                                providing quality products and excellent
                                customer service.
                            </p>

                        </div>


                        <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">

                            <div className="text-5xl mb-5">
                                🚀
                            </div>

                            <h3 className="text-2xl font-bold text-blue-950 mb-4">
                                Our Vision
                            </h3>

                            <p className="text-gray-600 leading-8">
                                Our vision is to become a trusted online
                                shopping destination where customers can
                                enjoy a convenient and reliable shopping
                                experience.
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* Why Choose Us */}
            <section className="px-6 md:px-16 py-20">

                <div className="container mx-auto">

                    <div className="text-center mb-12">

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
                            Why Choose Us?
                        </h2>

                        <p className="text-gray-500 mt-3">
                            We focus on giving you the best experience.
                        </p>

                    </div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                        <div className="text-center p-7 rounded-xl border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">

                            <div className="text-5xl mb-5">🚚</div>

                            <h3 className="font-bold text-xl text-blue-950 mb-3">
                                Fast Delivery
                            </h3>

                            <p className="text-gray-500">
                                Quick and convenient product delivery.
                            </p>

                        </div>


                        <div className="text-center p-7 rounded-xl border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">

                            <div className="text-5xl mb-5">⭐</div>

                            <h3 className="font-bold text-xl text-blue-950 mb-3">
                                Quality Products
                            </h3>

                            <p className="text-gray-500">
                                Quality products at affordable prices.
                            </p>

                        </div>


                        <div className="text-center p-7 rounded-xl border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">

                            <div className="text-5xl mb-5">🔒</div>

                            <h3 className="font-bold text-xl text-blue-950 mb-3">
                                Secure Shopping
                            </h3>

                            <p className="text-gray-500">
                                A convenient and secure shopping experience.
                            </p>

                        </div>


                        <div className="text-center p-7 rounded-xl border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">

                            <div className="text-5xl mb-5">💬</div>

                            <h3 className="font-bold text-xl text-blue-950 mb-3">
                                Customer Support
                            </h3>

                            <p className="text-gray-500">
                                We are ready to assist our customers.
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* Call To Action */}
            <section className="bg-blue-950 text-white px-6 py-16 text-center">

                <h2 className="text-3xl md:text-4xl font-bold mb-5">
                    Ready To Start Shopping?
                </h2>

                <p className="text-gray-300 mb-8">
                    Discover amazing products and enjoy shopping with us.
                </p>

                <Link to="/product">
                    <button className="bg-blue-500 hover:bg-blue-600 px-9 py-3 rounded-lg font-semibold transition duration-300">
                        Shop Now →
                    </button>
                </Link>

            </section>

        </>
    )
}

export default About