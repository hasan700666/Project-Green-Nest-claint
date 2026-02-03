import React from "react";

const PrivacyPolicy = () => {
  return (
    <div>
      <section className="min-h-screen bg-green-50 text-gray-800 py-16 px-6 md:px-20">
        <div className="max-w-5xl mx-auto">
          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-6 text-center">
            Privacy Policy
          </h1>

          <p className="text-center text-lg mb-10">
            At <span className="font-semibold text-green-700">GreenNest</span>,
            we value your privacy and are committed to protecting your personal
            information. This Privacy Policy explains how we collect, use, and
            safeguard your data when you visit or make a purchase from our
            store.
          </p>

          {/* Policy Sections */}
          <div className="space-y-10 text-gray-700">
            {/* 1. Information We Collect */}
            <div>
              <h2 className="text-2xl font-semibold text-green-700 mb-3">
                1. Information We Collect
              </h2>
              <p>We collect information you provide directly to us when you:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Create an account or place an order</li>
                <li>Subscribe to our newsletter</li>
                <li>Contact our support team</li>
                <li>Leave reviews or feedback</li>
              </ul>
              <p className="mt-3">
                This may include your name, email address, phone number,
                shipping address, and payment details.
              </p>
            </div>

            {/* 2. How We Use Your Information */}
            <div>
              <h2 className="text-2xl font-semibold text-green-700 mb-3">
                2. How We Use Your Information
              </h2>
              <ul className="list-disc list-inside space-y-1">
                <li>To process and fulfill your orders</li>
                <li>To communicate updates, promotions, and plant care tips</li>
                <li>To improve our products and services</li>
                <li>To comply with legal and security obligations</li>
              </ul>
            </div>

            {/* 3. Data Security */}
            <div>
              <h2 className="text-2xl font-semibold text-green-700 mb-3">
                3. Data Security
              </h2>
              <p>
                We take your privacy seriously. GreenNest uses secure payment
                gateways and encrypted data storage to protect your information
                from unauthorized access, alteration, or disclosure.
              </p>
            </div>

            {/* 4. Cookies */}
            <div>
              <h2 className="text-2xl font-semibold text-green-700 mb-3">
                4. Cookies
              </h2>
              <p>
                Our website uses cookies to enhance your browsing experience and
                to remember your preferences. You can disable cookies through
                your browser settings, but some site features may not function
                properly without them.
              </p>
            </div>

            {/* 5. Third-Party Services */}
            <div>
              <h2 className="text-2xl font-semibold text-green-700 mb-3">
                5. Third-Party Services
              </h2>
              <p>
                We may use trusted third-party services like payment processors
                or analytics tools. These services collect data according to
                their own privacy policies, which we encourage you to review.
              </p>
            </div>

            {/* 6. Your Rights */}
            <div>
              <h2 className="text-2xl font-semibold text-green-700 mb-3">
                6. Your Rights
              </h2>
              <p>
                You have the right to access, modify, or delete your personal
                information. To request data updates or removal, please contact
                us at{" "}
                <span className="font-semibold text-green-700">
                  privacy@greennest.com
                </span>
                .
              </p>
            </div>

            {/* 7. Updates to This Policy */}
            <div>
              <h2 className="text-2xl font-semibold text-green-700 mb-3">
                7. Updates to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our practices or for legal reasons. The updated
                version will always be available on this page.
              </p>
            </div>

            {/* Contact for Privacy Concerns */}
            <div>
              <h2 className="text-2xl font-semibold text-green-700 mb-3">
                Contact Us
              </h2>
              <p>
                If you have any questions about this Privacy Policy or how your
                data is handled, please reach out to us at{" "}
                <span className="font-semibold text-green-700">
                  privacy@greennest.com
                </span>
                .
              </p>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-sm text-gray-500 mt-12">
            © {new Date().getFullYear()} GreenNest — Indoor Plant Care & Store.
            All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
