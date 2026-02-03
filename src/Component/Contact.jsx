import React from 'react';

const Contact = () => {
    return (
        <div>
             <section className="min-h-screen bg-green-50 text-gray-800 py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-6 text-center">
          Contact GreenNest
        </h1>
        <p className="text-lg text-center mb-12">
          Have a question, suggestion, or need help with your plants?  
          We’d love to hear from you! 🌿
        </p>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left: Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-green-700 mb-2">
                Get in Touch
              </h2>
              <p>
                Reach out to our friendly team for any inquiries about products, 
                plant care tips, or your orders.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-green-700">Address</h3>
              <p>House #42, Green Road, Dhaka, Bangladesh</p>
            </div>

            <div>
              <h3 className="font-semibold text-green-700">Phone</h3>
              <p>+880 1234-567890</p>
            </div>

            <div>
              <h3 className="font-semibold text-green-700">Email</h3>
              <p>support@greennest.com</p>
            </div>

            <div className="flex space-x-4 pt-4">
              <a
                href="https://www.facebook.com/"
                className="hover:text-green-700"
                aria-label="Facebook"
              >
                🌿 Facebook
              </a>
              <a
                href="https://www.instagram.com/"
                className="hover:text-green-700"
                aria-label="Instagram"
              >
                🌸 Instagram
              </a>
              <a
                href="https://www.pinterest.com/"
                className="hover:text-green-700"
                aria-label="Pinterest"
              >
                🌼 Pinterest
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <form
            action="#"
            method="POST"
            className="bg-white shadow-lg rounded-2xl p-8 space-y-5"
          >
            <h2 className="text-2xl font-semibold text-green-700 mb-4">
              Send Us a Message
            </h2>

            <div>
              <label className="block mb-1 font-medium">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Message</label>
              <textarea
                rows="4"
                placeholder="Type your message..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Footer Note */}
        <p className="text-center text-sm mt-12 text-gray-600">
          © {new Date().getFullYear()} GreenNest — Indoor Plant Care & Store
        </p>
      </div>
    </section>
        </div>
    );
};

export default Contact;