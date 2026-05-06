import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Package, Truck, CheckCircle, MapPin, Calendar, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const TrackOrderPage = () => {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [tracking, setTracking] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = () => {
    setError("");
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (orderNumber.toLowerCase() === "test123" || orderNumber.toLowerCase() === "order123") {
        setTracking({
          orderNumber: orderNumber.toUpperCase(),
          status: "In Transit",
          estimatedDelivery: "December 6, 2024",
          carrier: "UPS",
          trackingNumber: "1Z999AA10123456784",
          items: [
            { name: "Classic White T-Shirt", quantity: 2, size: "M" },
            { name: "Slim Fit Jeans", quantity: 1, size: "32" }
          ],
          timeline: [
            {
              status: "Order Placed",
              date: "December 1, 2024",
              time: "10:30 AM",
              location: "Online",
              completed: true
            },
            {
              status: "Processing",
              date: "December 1, 2024",
              time: "2:15 PM",
              location: "Warehouse - Los Angeles, CA",
              completed: true
            },
            {
              status: "Shipped",
              date: "December 2, 2024",
              time: "9:45 AM",
              location: "Los Angeles, CA",
              completed: true
            },
            {
              status: "In Transit",
              date: "December 3, 2024",
              time: "6:30 AM",
              location: "Phoenix, AZ",
              completed: true
            },
            {
              status: "Out for Delivery",
              date: "December 6, 2024",
              time: "Expected",
              location: "Your City",
              completed: false
            },
            {
              status: "Delivered",
              date: "December 6, 2024",
              time: "Expected by 8:00 PM",
              location: "Your Address",
              completed: false
            }
          ]
        });
      } else {
        setError("Order not found. Please check your order number and email address.");
        setTracking(null);
      }
      setIsLoading(false);
    }, 1500);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Order Placed":
        return <Package className="h-5 w-5" />;
      case "Processing":
        return <Clock className="h-5 w-5" />;
      case "Shipped":
      case "In Transit":
        return <Truck className="h-5 w-5" />;
      case "Out for Delivery":
        return <MapPin className="h-5 w-5" />;
      case "Delivered":
        return <CheckCircle className="h-5 w-5" />;
      default:
        return <Package className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Track Your Order
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Enter your order details below to track your package in real-time.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="bg-gray-50 dark:bg-gray-900 p-6 sm:p-8 border border-gray-200 dark:border-gray-800">
            <div className="space-y-4 mb-6">
              <div>
                <label htmlFor="orderNumber" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Order Number *
                </label>
                <Input
                  id="orderNumber"
                  type="text"
                  placeholder="e.g., ORDER123"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="w-full rounded-none border-gray-200 dark:border-gray-800 bg-white dark:bg-black"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Email Address *
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-none border-gray-200 dark:border-gray-800 bg-white dark:bg-black"
                />
              </div>
            </div>

            {error && (
              <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            <Button
              onClick={handleTrack}
              disabled={isLoading || !orderNumber || !email}
              className="w-full bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 rounded-none h-12 text-sm font-medium uppercase tracking-wider"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                  Tracking...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Search className="h-4 w-4" />
                  Track Order
                </span>
              )}
            </Button>

            <p className="text-xs text-gray-500 dark:text-gray-500 mt-4 text-center">
              Try order number: <span className="font-medium">TEST123</span> to see a demo
            </p>
          </div>
        </motion.div>

        {tracking && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Order Summary */}
            <div className="bg-gray-50 dark:bg-gray-900 p-6 sm:p-8 border border-gray-200 dark:border-gray-800">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    Order #{tracking.orderNumber}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Carrier: {tracking.carrier} • Tracking: {tracking.trackingNumber}
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-sm font-medium">
                  <Truck className="h-4 w-4" />
                  {tracking.status}
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Estimated Delivery
                </p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  {tracking.estimatedDelivery}
                </p>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-gray-50 dark:bg-gray-900 p-6 sm:p-8 border border-gray-200 dark:border-gray-800">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Order Items
              </h3>
              <div className="space-y-3">
                {tracking.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        Size: {item.size} • Quantity: {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tracking Timeline */}
            <div className="bg-gray-50 dark:bg-gray-900 p-6 sm:p-8 border border-gray-200 dark:border-gray-800">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                Shipping Updates
              </h3>
              <div className="space-y-6">
                {tracking.timeline.map((event, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex items-center justify-center w-10 h-10 rounded-full ${
                          event.completed
                            ? "bg-black dark:bg-white text-white dark:text-black"
                            : "bg-gray-200 dark:bg-gray-800 text-gray-400 dark:text-gray-600"
                        }`}
                      >
                        {getStatusIcon(event.status)}
                      </div>
                      {index < tracking.timeline.length - 1 && (
                        <div
                          className={`w-0.5 h-full min-h-[40px] ${
                            event.completed
                              ? "bg-black dark:bg-white"
                              : "bg-gray-200 dark:bg-gray-800"
                          }`}
                        ></div>
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <h4
                        className={`text-base font-semibold mb-1 ${
                          event.completed
                            ? "text-gray-900 dark:text-white"
                            : "text-gray-400 dark:text-gray-600"
                        }`}
                      >
                        {event.status}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-0.5">
                        {event.date} • {event.time}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        {event.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help Section */}
            <div className="bg-gray-50 dark:bg-gray-900 p-6 sm:p-8 border border-gray-200 dark:border-gray-800 text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Need Help with Your Order?
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                If you have questions about your shipment, our customer service team is here to help.
              </p>
              <a
                href="/contact"
                className="inline-block bg-black dark:bg-white text-white dark:text-black px-6 py-3 text-sm font-medium uppercase tracking-wider hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
              >
                Contact Support
              </a>
            </div>
          </motion.div>
        )}

        {!tracking && !error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center p-8 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
          >
            <Package className="h-16 w-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Track Your Package
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              Enter your order number and email address above to see real-time updates on your shipment.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default TrackOrderPage;