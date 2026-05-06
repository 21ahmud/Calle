import React from "react";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const PrivacyPage = () => {
  const sections = [
    {
      title: "1. Information We Collect",
      content: "We collect information that you provide directly to us, including when you create an account, make a purchase, sign up for our newsletter, or contact us. This information may include your name, email address, postal address, phone number, payment information, and any other information you choose to provide. We also automatically collect certain information about your device when you use our website, including your IP address, browser type, operating system, and browsing behavior."
    },
    {
      title: "2. How We Use Your Information",
      content: "We use the information we collect to process and fulfill your orders; communicate with you about your orders, products, services, and promotional offers; personalize and improve your experience on our website; analyze trends and customer behavior; protect against fraudulent transactions and other liabilities; and comply with legal obligations. We may also use your information to send you marketing communications if you have opted in to receive them."
    },
    {
      title: "3. Information Sharing and Disclosure",
      content: "We do not sell, rent, or share your personal information with third parties for their marketing purposes without your explicit consent. We may share your information with service providers who perform services on our behalf, such as payment processing, order fulfillment, email delivery, and website hosting. These service providers are contractually obligated to protect your information and use it only for the purposes for which it was disclosed. We may also disclose your information if required by law or if we believe that such disclosure is necessary to protect our rights, protect your safety, investigate fraud, or respond to a government request."
    },
    {
      title: "4. Cookies and Tracking Technologies",
      content: "We use cookies and similar tracking technologies to collect information about your browsing activities and to remember your preferences. Cookies are small data files stored on your device. You can control cookies through your browser settings and other tools. However, if you disable cookies, some features of our website may not function properly. We also use web beacons, pixels, and other tracking technologies to help us understand how users interact with our website and emails."
    },
    {
      title: "5. Your Rights and Choices",
      content: "You have the right to access, update, or delete your personal information at any time by logging into your account or contacting us directly. You can opt out of receiving marketing communications from us by clicking the unsubscribe link in any marketing email or by updating your preferences in your account settings. If you are located in certain jurisdictions, you may have additional rights under applicable data protection laws, including the right to data portability, the right to object to processing, and the right to withdraw consent."
    },
    {
      title: "6. Data Security",
      content: "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption of data in transit and at rest, regular security assessments, and employee training on data protection. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security. We encourage you to use strong passwords and to be cautious about sharing your account credentials."
    },
    {
      title: "7. Data Retention",
      content: "We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When we no longer need your information, we will securely delete or anonymize it. The retention period may vary depending on the type of information and the purposes for which it was collected. For example, we may retain purchase history for accounting and legal compliance purposes."
    },
    {
      title: "8. International Data Transfers",
      content: "Your information may be transferred to and processed in countries other than your country of residence. These countries may have data protection laws that are different from the laws of your country. When we transfer your information internationally, we take appropriate safeguards to ensure that your information remains protected in accordance with this Privacy Policy and applicable data protection laws. This may include using standard contractual clauses or other approved transfer mechanisms."
    },
    {
      title: "9. Children's Privacy",
      content: "Our website is not intended for children under the age of 16, and we do not knowingly collect personal information from children under 16. If we learn that we have collected personal information from a child under 16 without parental consent, we will delete that information as quickly as possible. If you believe that we may have collected information from a child under 16, please contact us immediately."
    },
    {
      title: "10. Third-Party Links and Services",
      content: "Our website may contain links to third-party websites, plugins, and applications. When you click on these links or enable these features, you may be sharing information with these third parties. We do not control these third-party websites or their privacy practices, and this Privacy Policy does not apply to them. We encourage you to read the privacy policies of any third-party websites you visit."
    },
    {
      title: "11. California Privacy Rights",
      content: "If you are a California resident, you have specific rights under the California Consumer Privacy Act (CCPA). These rights include the right to know what personal information we collect, use, and disclose; the right to delete personal information we have collected from you; the right to opt out of the sale of personal information; and the right to non-discrimination for exercising your privacy rights. To exercise these rights, please contact us using the information provided below."
    },
    {
      title: "12. European Privacy Rights",
      content: "If you are located in the European Economic Area (EEA), United Kingdom, or Switzerland, you have certain rights under the General Data Protection Regulation (GDPR) and other applicable laws. These rights include the right to access your personal data; the right to rectification of inaccurate data; the right to erasure (right to be forgotten); the right to restrict processing; the right to data portability; and the right to object to processing. You also have the right to lodge a complaint with a supervisory authority if you believe your rights have been violated."
    },
    {
      title: "13. Changes to This Privacy Policy",
      content: "We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by posting the new Privacy Policy on our website and updating the 'Last Updated' date. We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information. Your continued use of our website after any changes indicates your acceptance of the updated Privacy Policy."
    },
    {
      title: "14. Contact Us",
      content: "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at privacy@calle.com or write to us at our mailing address. We will respond to your inquiry within a reasonable timeframe. If you are not satisfied with our response, you may have the right to lodge a complaint with your local data protection authority."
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
            <Shield className="h-12 w-12 text-gray-900 dark:text-white" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 text-center"
          >
            Privacy Policy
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
            At Calle, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
          </motion.p>
        </div>
      </section>


      {/* Add after introduction section */}
<div className="sticky top-20 bg-white dark:bg-black border-y border-gray-100 dark:border-gray-900 py-4 mb-8">
  <div className="max-w-4xl mx-auto px-4">
    <div className="flex flex-wrap gap-2 justify-center">
      {sections.slice(0, 6).map((section, index) => (
        <a 
          key={index}
          href={`#section-${index + 1}`}
          className="text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white px-3 py-1 rounded-full border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
        >
          {section.title.replace(/^\d+\.\s/, '')}
        </a>
      ))}
    </div>
  </div>
</div>

      {/* Privacy Sections */}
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
            Questions About Your Privacy?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            We're committed to protecting your personal information. If you have any questions or concerns about our privacy practices, please reach out to us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
            <a 
              href="mailto:privacy@calle.com" 
              className="text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-400 font-medium transition-colors"
            >
              privacy@calle.com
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

export default PrivacyPage;