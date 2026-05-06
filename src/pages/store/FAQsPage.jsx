import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQsPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: "Orders & Shipping",
      questions: [
        {
          question: "How long does shipping take?",
          answer: "Standard shipping typically takes 2-5 business days. Express shipping is available and takes 1-3 business days. International orders may take 10-15 business days depending on customs processing."
        },
        {
          question: "Do you offer free shipping?",
          answer: "Yes! We offer free standard shipping on all orders over 800EGP. Express shipping is available for an additional fee at checkout."
        },
        {
          question: "Can I track my order?",
          answer: "Absolutely! Once your order ships, you'll receive a tracking number via email. You can also track your order anytime by visiting our Track Order page."
        },
        {
          question: "Do you ship internationally?",
          answer: "Yes, we ship to most countries worldwide. International shipping rates and delivery times vary by destination. All applicable customs fees and duties are the responsibility of the customer."
        }
      ]
    },
    {
      category: "Returns & Exchanges",
      questions: [
        {
          question: "What is your return policy?",
          answer: "We offer a 15-day return policy on all items. Products must be unused, unworn, and in their original packaging with tags attached. Sale items are final sale and cannot be returned."
        },
        {
          question: "How do I start a return?",
          answer: "To initiate a return, contact our customer service team or visit your order history page. We'll provide you with a prepaid return label and instructions for sending your item back."
        },
        {
          question: "Can I exchange an item?",
          answer: "Yes! If you'd like to exchange an item for a different size or color, please contact us and we'll help facilitate the exchange. Exchange shipping is free within the US."
        },
        {
          question: "When will I receive my refund?",
          answer: "Refunds are processed within 5-7 business days of receiving your return. The refund will be issued to your original payment method. Please allow an additional 3-5 business days for the refund to appear in your account."
        }
      ]
    },
    {
      category: "Products & Sizing",
      questions: [
        {
          question: "How do I find my size?",
          answer: "Each product page includes a detailed size guide. We recommend measuring yourself and comparing your measurements to our size chart for the best fit. If you're between sizes, we suggest sizing up."
        },
        {
          question: "Are your products true to size?",
          answer: "Most of our products run true to size. However, specific fit notes are included on each product page. Check the product description for details about the fit and feel of each item."
        },
        {
          question: "What materials are your products made from?",
          answer: "We use high-quality, sustainable materials whenever possible. Each product page lists the specific materials and care instructions. Many of our items feature organic cotton, recycled polyester, and other eco-friendly fabrics."
        }
      ]
    },
    {
      category: "Account & Payment",
      questions: [
        {
          question: "Do I need an account to make a purchase?",
          answer: "No, you can checkout as a guest. However, creating an account allows you to track orders, save your shipping information, and access exclusive member benefits."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit cards (Visa, Mastercard, American Express, Discover), PayPal, Apple Pay, and Google Pay. All transactions are secure and encrypted."
        },
        {
          question: "Is my payment information secure?",
          answer: "Yes, absolutely. We use industry-standard SSL encryption to protect your payment information. We never store your complete credit card details on our servers."
        },
        {
          question: "Can I modify or cancel my order?",
          answer: "Orders can be modified or cancelled within 1 hour of placement. After that, your order enters our fulfillment process and cannot be changed. Please contact us immediately if you need to make changes."
        }
      ]
    }
  ];

  const toggleQuestion = (categoryIndex, questionIndex) => {
    const index = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === index ? null : index);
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
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Find answers to common questions about orders, shipping, returns, and more.
          </p>
        </motion.div>

        <div className="space-y-8 sm:space-y-12">
          {faqs.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-4 sm:mb-6">
                {category.category}
              </h2>
              <div className="space-y-3 sm:space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const index = `${categoryIndex}-${questionIndex}`;
                  const isOpen = openIndex === index;

                  return (
                    <div
                      key={questionIndex}
                      className="border border-gray-200 dark:border-gray-800 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleQuestion(categoryIndex, questionIndex)}
                        className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                      >
                        <span className="text-sm sm:text-base font-medium text-gray-900 dark:text-white pr-4">
                          {faq.question}
                        </span>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                        </motion.div>
                      </button>
                      <motion.div
                        initial={false}
                        animate={{
                          height: isOpen ? "auto" : 0,
                          opacity: isOpen ? 1 : 0
                        }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-2">
                          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 sm:mt-16 text-center p-6 sm:p-8 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-3">
            Still have questions?
          </h3>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6">
            Our customer service team is here to help. Contact us and we'll get back to you within 24 hours.
          </p>
          <a
            href="/contact"
            className="inline-block bg-black dark:bg-white text-white dark:text-black px-6 sm:px-8 py-3 text-sm sm:text-base font-medium uppercase tracking-wider hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQsPage;