import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Lock, Eye, FileText, Globe, Mail, CheckCircle, Users, Database, AlertCircle } from "lucide-react";

const PrivacyPage = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const features = [
    { icon: Lock, title: "Bank-Grade Encryption", description: "Military-standard data protection" },
    { icon: Eye, title: "Full Transparency", description: "Clear, honest data practices" },
    { icon: Shield, title: "Compliance First", description: "International & local standards" },
    { icon: Globe, title: "Secure Infrastructure", description: "Protected global networks" }
  ];

  const sections = [
    {
      title: "Introduction",
      icon: FileText,
      points: [
        "This Privacy Policy governs the collection, use, and protection of personal information by Calle ('we', 'us', or 'our').",
        "By accessing our website or using our services, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy.",
        "We are committed to protecting your privacy and handling your data in accordance with applicable Egyptian laws and international best practices.",
        "This policy applies to all users of our services within the Arab Republic of Egypt and internationally."
      ]
    },
    {
      title: "Information Collection",
      icon: Database,
      points: [
        "Personal Identification Information: Full name, email address, phone number, delivery address, and national identification details as required by Egyptian law.",
        "Financial Information: Payment card details, billing address, and transaction history processed through secure payment gateways.",
        "Account Information: Username, password (encrypted), purchase history, preferences, and communication records.",
        "Technical Data: IP address, browser type, device information, operating system, and website usage patterns collected automatically.",
        "Location Data: Geographic location for delivery purposes and service optimization, collected with your consent.",
        "Communication Records: Customer service interactions, feedback, reviews, and correspondence with our team."
      ]
    },
    {
      title: "Purpose of Data Processing",
      icon: CheckCircle,
      points: [
        "Order Processing & Fulfillment: To process your purchases, arrange delivery, and provide post-purchase support.",
        "Account Management: To create and maintain your customer account, manage your preferences, and provide personalized experiences.",
        "Payment Processing: To securely process transactions and prevent fraudulent activities in compliance with Egyptian banking regulations.",
        "Customer Service: To respond to your inquiries, resolve issues, and provide technical support.",
        "Marketing Communications: To send promotional offers, newsletters, and product updates (with your explicit consent and easy opt-out options).",
        "Legal Compliance: To meet our obligations under Egyptian law, including tax reporting and consumer protection requirements.",
        "Business Analytics: To analyze trends, improve our services, optimize user experience, and develop new features.",
        "Security & Fraud Prevention: To protect your account, detect suspicious activities, and maintain platform integrity."
      ]
    },
    {
      title: "Legal Basis for Processing",
      icon: Shield,
      points: [
        "Contractual Necessity: Processing required to fulfill our contract with you when you make a purchase or use our services.",
        "Legal Obligation: Compliance with Egyptian laws, including consumer protection, tax, and e-commerce regulations.",
        "Legitimate Interests: Business operations, fraud prevention, security measures, and service improvements.",
        "Consent: Marketing communications, optional features, and any processing requiring your explicit permission.",
        "We ensure that all data processing activities have a valid legal basis and respect your fundamental rights."
      ]
    },
    {
      title: "Data Sharing & Disclosure",
      icon: Users,
      points: [
        "Service Providers: We share data with trusted third-party vendors including payment processors, logistics partners, cloud hosting services, and email service providers. All providers are contractually bound to protect your data.",
        "Business Partners: Select partners may receive limited data to enhance service delivery, always with appropriate safeguards and agreements in place.",
        "Legal Authorities: We disclose information when required by Egyptian law, court orders, or governmental requests from authorized agencies.",
        "Corporate Transactions: In the event of a merger, acquisition, or asset sale, your information may be transferred subject to equivalent privacy protections.",
        "No Sale of Data: We do not sell, rent, or trade your personal information to third parties for marketing purposes.",
        "International Transfers: When data is transferred outside Egypt, we ensure adequate protection through standard contractual clauses and compliance with international frameworks."
      ]
    },
    {
      title: "Cookies & Tracking Technologies",
      icon: Eye,
      points: [
        "Essential Cookies: Necessary for website functionality, security, and basic operations. These cannot be disabled.",
        "Performance Cookies: Help us understand how visitors interact with our website by collecting anonymous usage statistics.",
        "Functional Cookies: Remember your preferences and settings to provide enhanced, personalized features.",
        "Marketing Cookies: Used to deliver relevant advertisements and track campaign effectiveness (requires your consent).",
        "Third-Party Cookies: Some content may include cookies from partners like Google Analytics, social media platforms, and payment processors.",
        "Cookie Management: You can control cookie preferences through your browser settings. Note that disabling certain cookies may limit website functionality.",
        "Web Beacons & Pixels: We use these technologies in emails and on our website to track engagement and improve communication effectiveness."
      ]
    },
    {
      title: "Data Security Measures",
      icon: Lock,
      points: [
        "Encryption: All sensitive data is encrypted in transit (TLS/SSL) and at rest using industry-standard protocols.",
        "Access Controls: Strict role-based access ensures only authorized personnel can access personal information on a need-to-know basis.",
        "Security Infrastructure: Firewalls, intrusion detection systems, and regular security audits protect against unauthorized access.",
        "Secure Payment Processing: We use PCI-DSS compliant payment gateways and never store complete credit card information.",
        "Employee Training: All staff members receive regular training on data protection, privacy practices, and security protocols.",
        "Incident Response: We maintain a comprehensive security incident response plan to address any potential breaches promptly.",
        "Regular Testing: Periodic vulnerability assessments and penetration testing ensure ongoing security effectiveness.",
        "Important Notice: While we implement robust security measures, no system is completely immune to security risks. We encourage you to use strong passwords and protect your account credentials."
      ]
    },
    {
      title: "Your Privacy Rights",
      icon: CheckCircle,
      points: [
        "Right to Access: Request a copy of all personal information we hold about you.",
        "Right to Rectification: Correct any inaccurate or incomplete personal data in your account.",
        "Right to Erasure: Request deletion of your personal information, subject to legal retention requirements.",
        "Right to Restrict Processing: Limit how we use your data in certain circumstances.",
        "Right to Data Portability: Receive your data in a structured, commonly used format for transfer to another service.",
        "Right to Object: Object to processing based on legitimate interests or for direct marketing purposes.",
        "Right to Withdraw Consent: Withdraw previously given consent at any time without affecting prior processing.",
        "Right to Lodge Complaints: File complaints with relevant Egyptian authorities if you believe your privacy rights have been violated.",
        "How to Exercise Rights: Contact us at privacy@calle.com with your request. We will respond within 30 days and may require identity verification."
      ]
    },
    {
      title: "Data Retention Policy",
      icon: Database,
      points: [
        "Active Accounts: Data retained while your account remains active and for providing ongoing services.",
        "Closed Accounts: Information retained for 3 years after account closure for legal compliance, dispute resolution, and business records.",
        "Transaction Records: Purchase history and invoices retained for 7 years as required by Egyptian tax and accounting laws.",
        "Marketing Data: Removed immediately upon unsubscribe or consent withdrawal, with suppression records kept to honor your preferences.",
        "Legal Hold: Data may be retained longer when required by ongoing legal proceedings or investigations.",
        "Anonymization: When possible, we anonymize data after the retention period expires rather than deleting it entirely.",
        "Deletion Procedures: Upon expiration of retention periods, data is securely deleted or destroyed following industry best practices."
      ]
    },
    {
      title: "Children's Privacy Protection",
      icon: AlertCircle,
      points: [
        "Our services are intended for users aged 18 years and older.",
        "We do not knowingly collect personal information from individuals under 18 without verified parental consent.",
        "If we discover that we have inadvertently collected data from a minor, we will delete such information immediately.",
        "Parents or guardians who believe we may have information about their child should contact us immediately at privacy@calle.com.",
        "We comply with all Egyptian regulations regarding the protection of minors' personal information."
      ]
    },
    {
      title: "Third-Party Services & Links",
      icon: Globe,
      points: [
        "Our website may contain links to external websites, applications, or services not operated by Calle.",
        "We are not responsible for the privacy practices or content of third-party sites.",
        "This Privacy Policy does not apply to any third-party services, even if accessed through our platform.",
        "We encourage you to review the privacy policies of any external services before providing personal information.",
        "Social Media Integration: When you interact with social media features on our site, those platforms may collect information according to their own policies."
      ]
    },
    {
      title: "Marketing Communications",
      icon: Mail,
      points: [
        "With your consent, we send promotional emails, SMS messages, and notifications about products, services, and special offers.",
        "Opt-Out Options: Every marketing message includes an unsubscribe link. You can also manage preferences in your account settings.",
        "Transactional Messages: Order confirmations, shipping updates, and account notifications are sent regardless of marketing preferences as they are essential to our service.",
        "Frequency: We respect your inbox and limit promotional communications to reasonable frequencies.",
        "Preference Center: Customize which types of communications you wish to receive through your account dashboard."
      ]
    },
    {
      title: "International Data Transfers",
      icon: Globe,
      points: [
        "Calle may transfer your personal information to servers and service providers located outside Egypt.",
        "When we transfer data internationally, we ensure adequate protection through approved mechanisms including standard contractual clauses.",
        "Data may be processed in countries that have different data protection laws than Egypt.",
        "We assess the privacy practices of all international partners to ensure your information remains protected.",
        "You have the right to information about international transfers and to object in certain circumstances."
      ]
    },
    {
      title: "Changes to This Privacy Policy",
      icon: FileText,
      points: [
        "We reserve the right to modify this Privacy Policy at any time to reflect changes in our practices, technology, or legal requirements.",
        "Material changes will be communicated via email to registered users and through prominent notices on our website.",
        "The 'Effective Date' at the top of this policy indicates when it was last updated.",
        "Continued use of our services after changes constitutes acceptance of the updated Privacy Policy.",
        "We encourage you to review this policy periodically to stay informed about how we protect your information.",
        "Previous versions of this policy are available upon request for your reference."
      ]
    },
    {
      title: "Contact Information",
      icon: Mail,
      points: [
        "For any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:",
        "Email: privacy@calle.com",
        "Response Time: We aim to respond to all privacy inquiries within 5 business days.",
        "Formal Complaints: If you are not satisfied with our response, you have the right to lodge a complaint with the relevant Egyptian data protection authority.",
        "Data Protection Officer: For complex privacy matters, you may request to speak with our Data Protection Officer."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      
      <motion.section 
        style={{ opacity, scale }}
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 mb-8 shadow-2xl">
              <Shield className="h-12 w-12 text-white dark:text-black" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-8"
          >
            Privacy Policy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            As we launch in Egypt, your trust is our foundation. We are committed to protecting your personal information with the highest standards of security and transparency.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-500"
          >
            <FileText className="h-4 w-4" />
            <span>Effective Date: January 1, 2026</span>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Privacy Commitment
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Calle is committed to maintaining the highest standards of privacy protection. As we establish our presence in Egypt, we adhere to international best practices and local regulations to ensure your personal information is handled with the utmost care and security.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="relative p-6 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 transition-all duration-300 hover:shadow-lg h-full">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gray-900 dark:bg-white mb-4 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-6 w-6 text-white dark:text-black" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Privacy Policy Details
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A comprehensive overview of how we collect, use, and protect your personal information
            </p>
          </motion.div>

          <div className="space-y-6">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.02 }}
              >
                <div className="group relative p-8 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-300 hover:shadow-md">
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gray-900 dark:bg-white group-hover:scale-105 transition-transform duration-300">
                        <section.icon className="h-6 w-6 text-white dark:text-black" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                        {section.title}
                      </h3>
                      <ul className="space-y-3">
                        {section.points.map((point, pointIndex) => (
                          <li key={pointIndex} className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-1">
                              <div className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-600"></div>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                              {point}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-gray-800 to-black dark:from-white dark:via-gray-100 dark:to-gray-200 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white dark:bg-black mb-8 shadow-xl">
              <Mail className="h-8 w-8 text-gray-900 dark:text-white" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-black mb-4">
              Questions About Your Privacy?
            </h2>
            
            <p className="text-lg text-gray-300 dark:text-gray-700 mb-10 max-w-2xl mx-auto">
              Our privacy team is here to help. If you have any questions, concerns, or requests regarding your personal information, please don't hesitate to contact us.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="mailto:privacy@calle.com" 
                className="group inline-flex items-center gap-3 px-8 py-4 bg-white dark:bg-black text-gray-900 dark:text-white rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Mail className="h-5 w-5" />
                privacy@calle.com
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">
              © 2026 Calle. All rights reserved.
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-600">
              Launching in Egypt | Committed to Your Privacy
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PrivacyPage;