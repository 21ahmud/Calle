import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const StoreFooter = () => {
  const footerLinks = [
    {
      title: "Shop",
      links: [
        { label: "All Products", href: "/products" },
        { label: "New Arrivals", href: "/new" },
        { label: "Best Sellers", href: "/best-sellers" },
        { label: "Sale", href: "/sale" },
      ],
    },
    {
      title: "Customer Service",
      links: [
        { label: "Contact Us", href: "/contact" },
        { label: "FAQs", href: "/faq" },
        { label: "Shipping & Returns", href: "/shipping" },
        { label: "Track Order", href: "/track-order" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Press", href: "/press" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms & Conditions", href: "/terms" },
      ],
    },
  ];

  const socialIcons = [
    { icon: <Facebook className="h-4 w-4" />, href: "#", label: "Facebook" },
    { icon: <Instagram className="h-4 w-4" />, href: "#", label: "Instagram" },
    { icon: <Twitter className="h-4 w-4" />, href: "#", label: "Twitter" },
    { icon: <Youtube className="h-4 w-4" />, href: "#", label: "Youtube" },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <footer className="bg-white dark:bg-black border-t border-gray-100 dark:border-gray-900 w-full">
      <div className="w-full px-4 sm:px-5 md:px-6 lg:px-8 py-12 sm:py-14 md:py-16">
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 md:gap-12 mb-10 sm:mb-12">
          {footerLinks.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              custom={sectionIndex}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="xs:col-span-1"
            >
              <h4
                className="text-xs font-semibold uppercase tracking-wider text-gray-900 dark:text-white mb-3 sm:mb-4"
                style={{ letterSpacing: '0.1em' }}
              >
                {section.title}
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            custom={footerLinks.length}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="col-span-1 xs:col-span-2 md:col-span-3 lg:col-span-2"
          >
            <h4
              className="text-xs font-semibold uppercase tracking-wider text-gray-900 dark:text-white mb-3 sm:mb-4"
              style={{ letterSpacing: '0.1em' }}
            >
              Newsletter
            </h4>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="flex flex-col sm:flex-row gap-2 mb-4 sm:mb-6" onSubmit={(e) => e.preventDefault()}>
              <div className="relative flex-grow">
                <Input
                  type="email"
                  placeholder="Email address"
                  className="pl-3 pr-3 py-2 text-xs sm:text-sm border-gray-200 dark:border-gray-800 bg-transparent rounded-none focus:ring-1 focus:ring-gray-900 dark:focus:ring-white w-full"
                />
              </div>
              <Button
                type="submit"
                className="bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-black whitespace-nowrap text-xs sm:text-sm px-4 sm:px-6 rounded-none font-medium tracking-wide uppercase h-10"
                style={{ letterSpacing: '0.05em' }}
              >
                Subscribe
              </Button>
            </form>

            <div className="flex gap-3 sm:gap-4">
              {socialIcons.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="border-t border-gray-100 dark:border-gray-900 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm">
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <span
              className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 dark:text-white"
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                letterSpacing: '0.1em',
                fontWeight: '700'
              }}
            >
              CALLE
            </span>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs text-gray-500 dark:text-gray-500 text-center sm:text-left"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <p>© {new Date().getFullYear()} Calle. All rights reserved.</p>
            <div className="flex gap-3 sm:gap-4">
              <Link to="/privacy" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default StoreFooter;