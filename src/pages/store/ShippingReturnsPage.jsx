import React from "react";
import { motion } from "framer-motion";
import { Package, Truck, RefreshCw, Shield, Clock, Globe } from "lucide-react";

const ShippingReturnsPage = () => {
  const shippingOptions = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Standard Shipping",
      time: "5-7 Business Days",
      price: "Free on orders over $50"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Express Shipping",
      time: "2-3 Business Days",
      price: "$15.00"
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "International Shipping",
      time: "10-15 Business Days",
      price: "Varies by location"
    }
  ];

  const returnSteps = [
    {
      step: 1,
      title: "Initiate Return",
      description: "Contact us or visit your order history to start a return within 30 days of delivery."
    },
    {
      step: 2,
      title: "Package Your Item",
      description: "Place the item in its original packaging with all tags attached. Print and include the return label."
    },
    {
      step: 3,
      title: "Ship It Back",
      description: "Drop off your package at any authorized carrier location. Tracking is included with your label."
    },
    {
      step: 4,
      title: "Receive Refund",
      description: "Once we receive your return, we'll process your refund within 5-7 business days."
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Shipping & Returns
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Everything you need to know about getting your order and making returns easy.
          </p>
        </motion.div>

        {/* Shipping Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16 sm:mb-20"
        >
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <Package className="h-8 w-8 text-gray-900 dark:text-white" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Shipping Information
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {shippingOptions.map((option, index) => (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="p-6 border border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 transition-colors"
              >
                <div className="text-gray-900 dark:text-white mb-4">
                  {option.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {option.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  {option.time}
                </p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {option.price}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <div className="bg-gray-50 dark:bg-gray-900 p-6 sm:p-8 border border-gray-200 dark:border-gray-800">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Shipping Details
              </h3>
              <ul className="space-y-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">
                <li>Orders are processed within 1-2 business days</li>
                <li>You'll receive a tracking number via email once your order ships</li>
                <li>Shipping addresses cannot be changed once an order is placed</li>
                <li>We ship to P.O. boxes within the United States</li>
                <li>International orders may be subject to customs fees and import duties</li>
                <li>Holiday and promotional periods may extend processing times</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Returns Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16 sm:mb-20"
        >
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <RefreshCw className="h-8 w-8 text-gray-900 dark:text-white" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Returns Policy
            </h2>
          </div>

          <div className="mb-8">
            <div className="bg-gray-50 dark:bg-gray-900 p-6 sm:p-8 border border-gray-200 dark:border-gray-800 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Return Eligibility
              </h3>
              <div className="space-y-4 text-sm sm:text-base text-gray-600 dark:text-gray-400">
                <p>We want you to love your purchase! If you're not completely satisfied, we offer a 30-day return policy on most items.</p>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white mb-2">Items must be:</p>
                  <ul className="space-y-2 ml-5 list-disc">
                    <li>Returned within 30 days of delivery</li>
                    <li>Unused and unworn</li>
                    <li>In original packaging with all tags attached</li>
                    <li>Accompanied by proof of purchase</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white mb-2">Non-returnable items:</p>
                  <ul className="space-y-2 ml-5 list-disc">
                    <li>Final sale and clearance items</li>
                    <li>Gift cards</li>
                    <li>Personal care items</li>
                    <li>Items marked as non-returnable</li>
                  </ul>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              How to Return
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {returnSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="relative"
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-center w-12 h-12 bg-black dark:bg-white text-white dark:text-black font-bold text-lg mb-4">
                      {step.step}
                    </div>
                    <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Exchanges Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-16 sm:mb-20"
        >
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <Shield className="h-8 w-8 text-gray-900 dark:text-white" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Exchanges
            </h2>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 p-6 sm:p-8 border border-gray-200 dark:border-gray-800">
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4">
              Need a different size or color? We're happy to help! Exchanges are processed as a return and new order to ensure you get your item as quickly as possible.
            </p>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4">
              To exchange an item, please contact our customer service team with your order number and the item you'd like to exchange. We'll guide you through the process and waive shipping fees on exchange orders within the US.
            </p>
            <p className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">
              Exchange shipping is free within the United States!
            </p>
          </div>
        </motion.section>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center p-8 sm:p-10 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-3">
            Need Help?
          </h3>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Our customer service team is here to assist you with any shipping or return questions. We typically respond within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block bg-black dark:bg-white text-white dark:text-black px-8 py-3 text-sm font-medium uppercase tracking-wider hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
            >
              Contact Us
            </a>
            <a
              href="/track-order"
              className="inline-block bg-transparent border border-gray-900 dark:border-white text-gray-900 dark:text-white px-8 py-3 text-sm font-medium uppercase tracking-wider hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            >
              Track Order
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ShippingReturnsPage;