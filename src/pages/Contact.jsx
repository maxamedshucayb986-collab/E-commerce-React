function Contact() {
    return (
        <>

            {/* Hero Section */}
            <section className="bg-blue-950 text-white px-6 py-20 text-center">

                <p className="text-blue-400 font-semibold tracking-widest mb-4">
                    GET IN TOUCH
                </p>

                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    Contact <span className="text-blue-400">Us</span>
                </h1>

                <p className="text-gray-300 max-w-2xl mx-auto leading-8">
                    Have questions or need assistance? We are always
                    ready to help you. Get in touch with our team.
                </p>

            </section>


            {/* Contact Section */}
            <section className="px-6 md:px-16 py-20 bg-gray-50">

                <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Contact Information */}
                    <div>

                        <p className="text-blue-600 font-bold tracking-widest mb-3">
                            CONTACT INFORMATION
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-6">
                            Let's Talk About Your Needs
                        </h2>

                        <p className="text-gray-600 leading-8 mb-10">
                            We would love to hear from you. Contact us
                            for product information, orders or any
                            questions you may have.
                        </p>


                        {/* Email */}
                        <div className="flex items-center gap-5 bg-white p-5 rounded-xl shadow-md mb-5 hover:shadow-lg transition">

                            <div className="bg-blue-100 text-3xl p-4 rounded-lg">
                                ✉️
                            </div>

                            <div>
                                <h3 className="font-bold text-blue-950 text-lg">
                                    Email Address
                                </h3>

                                <p className="text-gray-500">
                                    info@ecommerce.com
                                </p>
                            </div>

                        </div>


                        {/* Phone */}
                        <div className="flex items-center gap-5 bg-white p-5 rounded-xl shadow-md mb-5 hover:shadow-lg transition">

                            <div className="bg-blue-100 text-3xl p-4 rounded-lg">
                                📞
                            </div>

                            <div>
                                <h3 className="font-bold text-blue-950 text-lg">
                                    Phone Number
                                </h3>

                                <p className="text-gray-500">
                                    +252 61 0000000
                                </p>
                            </div>

                        </div>


                        {/* Location */}
                        <div className="flex items-center gap-5 bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition">

                            <div className="bg-blue-100 text-3xl p-4 rounded-lg">
                                📍
                            </div>

                            <div>
                                <h3 className="font-bold text-blue-950 text-lg">
                                    Our Location
                                </h3>

                                <p className="text-gray-500">
                                    Mogadishu, Somalia
                                </p>
                            </div>

                        </div>

                    </div>


                    {/* Contact Form */}
                    <div className="bg-white p-7 md:p-10 rounded-2xl shadow-xl">

                        <h2 className="text-2xl font-bold text-blue-950 mb-2">
                            Send Us A Message
                        </h2>

                        <p className="text-gray-500 mb-8">
                            Fill out the form below and contact our team.
                        </p>

                        <form className="space-y-6">

                            {/* Name */}
                            <div>
                                <label className="block text-blue-950 font-semibold mb-2">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                                />
                            </div>


                            {/* Email */}
                            <div>
                                <label className="block text-blue-950 font-semibold mb-2">
                                    Your Email
                                </label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                                />
                            </div>


                            {/* Subject */}
                            <div>
                                <label className="block text-blue-950 font-semibold mb-2">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter subject"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                                />
                            </div>


                            {/* Message */}
                            <div>
                                <label className="block text-blue-950 font-semibold mb-2">
                                    Your Message
                                </label>

                                <textarea
                                    rows="5"
                                    placeholder="Write your message here..."
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                ></textarea>
                            </div>


                            {/* Button */}
                            <button
                                type="submit"
                                className="w-full bg-blue-950 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition duration-300 shadow-md"
                            >
                                Send Message →
                            </button>

                        </form>

                    </div>

                </div>

            </section>


            {/* FAQ Section */}
            <section className="px-6 md:px-16 py-16">

                <div className="text-center mb-12">

                    <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
                        Frequently Asked Questions
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Here are some common questions from our customers.
                    </p>

                </div>


                <div className="max-w-3xl mx-auto space-y-5">

                    <div className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition">
                        <h3 className="font-bold text-blue-950 text-lg mb-3">
                            How can I place an order?
                        </h3>

                        <p className="text-gray-600">
                            Visit our product page, explore available products
                            and choose the product you want.
                        </p>
                    </div>


                    <div className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition">
                        <h3 className="font-bold text-blue-950 text-lg mb-3">
                            Do you offer product delivery?
                        </h3>

                        <p className="text-gray-600">
                            We aim to provide convenient delivery services
                            for our customers.
                        </p>
                    </div>


                    <div className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition">
                        <h3 className="font-bold text-blue-950 text-lg mb-3">
                            How can I contact customer support?
                        </h3>

                        <p className="text-gray-600">
                            You can contact our team through email
                            or phone for assistance.
                        </p>
                    </div>

                </div>

            </section>


        </>
    )
}

export default Contact