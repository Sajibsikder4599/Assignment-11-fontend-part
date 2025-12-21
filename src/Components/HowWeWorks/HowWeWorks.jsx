import { motion } from "framer-motion";
import {
  FaShoppingCart,
  FaTruckPickup,
  FaClipboardCheck,
  FaShippingFast,
} from "react-icons/fa";

export default function HowItWorks() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gradiant"> How We Work</h2>
        <p className="text-gray-600 mt-2">
          A neat icon-based section increases transparency and trust.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
        {/* Step 1 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg"
        >
          <div className="flex justify-center mb-4">
            <FaShoppingCart size={40} className="text-blue-500" />
          </div>
          <h3 className="font-semibold text-lg text-emerald-400 mb-2">
            Step 1: Place Order
          </h3>
          <p className="text-gray-600">
            Submit your request with book details and delivery address.
          </p>
        </motion.div>

        {/* Step 2 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg"
        >
          <div className="flex justify-center mb-4">
            <FaTruckPickup className="text-green-500 text-5xl" />
          </div>
          <h3 className="font-semibold text-lg text-emerald-400 mb-2">
            Step 2: Pickup
          </h3>
          <p className="text-gray-600">
            Our rider will collect the book from your home or library.
          </p>
        </motion.div>

        {/* Step 3 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg"
        >
          <div className="flex justify-center mb-4">
            <FaClipboardCheck className="text-yellow-500 text-5xl" />
          </div>
          <h3 className="font-semibold text-lg text-emerald-400 mb-2">
            Step 3: Quality Check
          </h3>
          <p className="text-gray-600">
            We inspect the book’s condition and ensure safe packaging.
          </p>
        </motion.div>

        {/* Step 4 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg"
        >
          <div className="flex justify-center mb-4">
            <FaShippingFast className="text-red-500 text-5xl" />
          </div>
          <h3 className="font-semibold text-emerald-400 text-lg mb-2">
            Step 4: Swift Delivery
          </h3>
          <p className="text-gray-600">
            The book is quickly delivered to the customer’s hands.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
