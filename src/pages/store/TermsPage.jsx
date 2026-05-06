import React from "react";
import { motion } from "framer-motion";
import { ScrollText } from "lucide-react";

const TermsPage = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing and using the Calle website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use our services."
    },
    {
      title: "2. Use License",
      content: "Permission is granted to temporarily download one copy of the materials on Calle's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not: modify or copy the materials; use the materials for any commercial purpose or for any public display; attempt to reverse engineer any software contained on Calle's website; remove any copyright or other proprietary notations from the materials; or transfer the materials to another person or 'mirror' the materials on any other server."
    },
    {
      title: "3. User Accounts",
      content: "When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account. You are responsible for safeguarding the password that you use to access the service and for any activities or actions under your password."
    },
    {
      title: "4. Purchases and Payment",
      content: "All purchases made through our website are subject to product availability. We reserve the right to limit the quantity of items purchased per person, per household, or per order. Prices and availability are subject to change without notice. We accept various payment methods as displayed during checkout. By providing payment information, you represent and warrant that you are authorized to use the designated payment method."
    },
    {
      title: "5. Shipping and Delivery",
      content: "Shipping times vary based on your location and the shipping method selected. We are not responsible for delays caused by customs, shipping carriers, or other circumstances beyond our control. Risk of loss and title for items purchased pass to you upon delivery to the carrier."
    },
    {
      title: "6. Returns and Refunds",
      content: "We accept returns within 30 days of purchase for items in their original condition with tags attached. Certain items such as final sale products, intimate apparel, and customized items are not eligible for return. Refunds will be processed to the original payment method within 5-10 business days of receiving the returned item. Shipping costs are non-refundable unless the return is due to our error."
    },
    {
      title: "7. Intellectual Property",
      content: "The content on this website, including but not limited to text, graphics, logos, images, and software, is the property of Calle or its content suppliers and is protected by international copyright laws. You may not reproduce, distribute, or create derivative works from our content without express written permission."
    },
    {
      title: "8. User Content",
      content: "By submitting content to our website (including reviews, comments, and photos), you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and display that content in connection with our business. You represent that you own or have the necessary rights to any content you submit and that such content does not violate any third-party rights."
    },
    {
      title: "9. Prohibited Uses",
      content: "You may not use our website: in any way that violates any applicable national or international law or regulation; to transmit any unsolicited or unauthorized advertising or promotional material; to impersonate or attempt to impersonate Calle, a Calle employee, another user, or any other person or entity; to engage in any conduct that restricts or inhibits anyone's use or enjoyment of the website."
    },
    {
      title: "10. Disclaimer of Warranties",
      content: "Our website and all products are provided 'as is' without warranties of any kind, either express or implied. We do not warrant that our website will be uninterrupted, secure, or error-free, or that defects will be corrected. We make no warranties about the accuracy or completeness of the website's content or the content of any websites linked to our website."
    },
    {
      title: "11. Limitation of Liability",
      content: "In no event shall Calle, its directors, employees, or agents be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the website."
    },
    {
      title: "12. Indemnification",
      content: "You agree to defend, indemnify, and hold harmless Calle and its affiliates from and against any claims, damages, obligations, losses, liabilities, costs, or debt, and expenses arising from your use of the website, your violation of these Terms, or your violation of any third-party rights."
    },
    {
      title: "13. Governing Law",
      content: "These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Calle operates, without regard to its conflict of law provisions. Any disputes arising from these Terms or your use of the website shall be resolved in the courts of that jurisdiction."
    },
    {
      title: "14. Changes to Terms",
      content: "We reserve the right to modify or replace these Terms at any time at our sole discretion. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion. By continuing to access or use our website after revisions become effective, you agree to be bound by the revised terms."
    },
    {
      title: "15. Contact Information",
      content: "If you have any questions about these Terms, please contact us at legal@calle.com or through our contact page. We will make every effort to respond to your inquiry within 48 hours."
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center mb-6"
          >
            <ScrollText className="h-12 w-12 text-gray-900 dark:text-white" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 text-center"
          >
            Terms & Conditions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm text-gray-600 dark:text-gray-400 text-center"
          >
            Last Updated: December 1, 2025
          </motion.p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            Welcome to Calle. These Terms and Conditions outline the rules and regulations for the use of our website and services. By accessing this website, we assume you accept these terms and conditions in full. Do not continue to use Calle's website if you do not accept all of the terms and conditions stated on this page.
          </motion.p>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {section.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {section.content}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Questions About Our Terms?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            If you have any questions or concerns about these Terms and Conditions, please don't hesitate to reach out to our legal team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
            <a 
              href="mailto:legal@calle.com" 
              className="text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-400 font-medium transition-colors"
            >
              legal@calle.com
            </a>
            <span className="hidden sm:inline text-gray-400">|</span>
            <a 
              href="/contact" 
              className="text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-400 font-medium transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;