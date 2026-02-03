import React from "react";

const About = () => {
  return (
    <div>
      <section className="min-h-screen bg-green-50 text-gray-800 py-16 px-6 md:px-20">
        <div className="max-w-5xl mx-auto">
          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-6 text-center">
            About GreenNest
          </h1>

          {/* Intro Paragraph */}
          <p className="text-lg text-center mb-10">
            Welcome to{" "}
            <span className="font-semibold text-green-700">GreenNest</span> —
            your trusted destination for lush indoor plants and expert care
            guidance. We believe every home deserves the calm and freshness that
            plants bring.
          </p>

          {/* Two-column Layout */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Left: Text */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-green-700">
                Our Mission
              </h2>
              <p className="mb-6 leading-relaxed">
                At GreenNest, our mission is to make indoor gardening simple,
                joyful, and sustainable. We handpick healthy plants and provide
                essential care tips so both beginners and experts can grow their
                green spaces with confidence.
              </p>

              <h2 className="text-2xl font-semibold mb-4 text-green-700">
                What We Offer
              </h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Wide range of indoor plants for every space</li>
                <li>Expert care tips and maintenance guides</li>
                <li>Eco-friendly pots, fertilizers, and tools</li>
                <li>Personalized plant care consultations</li>
              </ul>
            </div>

            {/* Right: Image */}
            <div className="flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80"
                alt="Indoor plants in sunlight"
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>

          {/* Bottom Quote */}
          <div className="mt-16 text-center">
            <blockquote className="italic text-xl text-green-800">
              “Let nature breathe within your walls — grow with GreenNest.”
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
