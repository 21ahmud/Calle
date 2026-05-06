import React from "react";
import { motion } from "framer-motion";
import { Download, Mail, FileText, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const PressPage = () => {
  const pressReleases = [
    {
      date: "December 1, 2025",
      title: "Calle Launches Sustainable Collection for Winter 2024",
      excerpt: "New eco-friendly line features recycled materials and ethical manufacturing practices.",
      category: "Product Launch"
    },
    {
      date: "November 15, 2024",
      title: "Calle Expands to European Markets",
      excerpt: "Fashion retailer announces expansion into UK, France, and Germany with new distribution centers.",
      category: "Business"
    },
    {
      date: "October 28, 2024",
      title: "Calle Partners with Local Artisans for Limited Edition Series",
      excerpt: "Exclusive collaboration brings unique handcrafted pieces to the modern wardrobe.",
      category: "Collaboration"
    },
    {
      date: "September 10, 2024",
      title: "Calle Achieves Carbon Neutral Operations",
      excerpt: "Company reaches major sustainability milestone ahead of 2025 target.",
      category: "Sustainability"
    }
  ];

  const mediaAssets = [
    {
      icon: <ImageIcon className="h-5 w-5" />,
      title: "Brand Logos",
      description: "High-resolution logos in various formats",
      size: "2.4 MB"
    },
    {
      icon: <FileText className="h-5 w-5" />,
      title: "Brand Guidelines",
      description: "Complete brand identity and usage guide",
      size: "8.1 MB"
    },
    {
      icon: <ImageIcon className="h-5 w-5" />,
      title: "Product Images",
      description: "High-quality product photography",
      size: "45.2 MB"
    },
    {
      icon: <FileText className="h-5 w-5" />,
      title: "Fact Sheet",
      description: "Company overview and key statistics",
      size: "156 KB"
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6"
          >
            Press & Media
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Latest news, press releases, and media resources for journalists and content creators.
          </motion.p>
        </div>
      </section>

      {/* Press Contact */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <div className="border border-gray-200 dark:border-gray-800 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Media Inquiries
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              For press inquiries, interviews, or media requests, please contact our press team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="mailto:press@calle.com" className="text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-400 transition-colors">
                press@calle.com
              </a>
              <span className="hidden sm:inline text-gray-400">|</span>
              <span className="text-gray-600 dark:text-gray-400">
                +1 (555) 123-4567
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12">
            Recent News
          </h2>
          <div className="space-y-6">
            {pressReleases.map((release, index) => (
              <motion.article
                key={release.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="border-b border-gray-200 dark:border-gray-800 pb-6 last:border-b-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-500">
                    {release.date}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-gray-900 dark:text-white font-semibold">
                    {release.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 hover:text-gray-600 dark:hover:text-gray-400 transition-colors cursor-pointer">
                  {release.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {release.excerpt}
                </p>
                <button className="text-sm text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-400 font-medium uppercase tracking-wide transition-colors">
                  Read More →
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Media Assets */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12">
            Media Kit
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mediaAssets.map((asset, index) => (
              <motion.div
                key={asset.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="border border-gray-200 dark:border-gray-800 p-6 hover:border-gray-900 dark:hover:border-white transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-gray-900 dark:text-white">
                    {asset.icon}
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-500">
                    {asset.size}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {asset.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {asset.description}
                </p>
                <Button
                  className="w-full bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-black rounded-none font-medium tracking-wide uppercase inline-flex items-center justify-center gap-2"
                  style={{ letterSpacing: '0.05em' }}
                >
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Stay Updated
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Subscribe to receive the latest press releases and company news.
          </p>
          <Link to="/contact">
            <Button
              className="bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-black rounded-none font-medium tracking-wide uppercase inline-flex items-center gap-2"
              style={{ letterSpacing: '0.05em' }}
            >
              <Mail className="h-4 w-4" />
              Contact Press Team
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PressPage;