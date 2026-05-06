import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Clock, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import BlurText from '@/components/ui/BlurText';
import { useToast } from '@/components/ui/use-toast';
import { Link } from "react-router-dom";

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    toast({
      title: "Message sent successfully!",
      description: "We'll get back to you within 24 hours.",
      className: "bg-black text-white dark:bg-white dark:text-black"
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      details: "support@calle.com",
      description: "Send us an email anytime"
    },
    {
      icon: Phone,
      title: "Phone",
      details: "+20 111-863-4437",
      description: "You can send us a message anytime"
    },
    {
      icon: MapPin,
      title: "Office",
      details: "Fouad Street, Mahatet El Raml",
      description: "Alexandria, Egypt"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Mon - Fri: 9am - 8pm",
      description: "Sat - Sun: 10am - 6pm"
    }
  ];

  return (
    <div className="overflow-x-hidden bg-white dark:bg-black">
      <motion.section 
        className="relative section-padding-x section-padding-y min-h-[70vh] flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
        
        <div className="container-max mx-auto flex flex-col items-center text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <BlurText
              text={`Get in Touch`}
              delay={90}
              animateBy="letters"
              direction="top"
              className="whitespace-pre-line text-4xl sm:text-5xl md:text-7xl font-light text-black dark:text-white mb-8 tracking-tight leading-tight"
            />
          </motion.div>

          <motion.p 
            className="text-lg md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto font-light leading-relaxed mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Have a question or feedback? We'd love to hear from you. Our team is here to help you with anything you need.
          </motion.p>

          <motion.p 
            className="text-base md:text-lg text-gray-500 dark:text-gray-400 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            Every conversation starts with a hello. This is ours.
          </motion.p>
        </div>
      </motion.section>

      <motion.section
        className="section-padding-x section-padding-y bg-white dark:bg-black"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-8 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg transition-shadow duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center mb-6 group-hover:bg-black dark:group-hover:bg-white transition-colors duration-300">
                  <info.icon className="h-5 w-5 text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-light mb-2 text-black dark:text-white tracking-tight">{info.title}</h3>
                <p className="text-base font-medium text-black dark:text-white mb-1">{info.details}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-light">{info.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              variants={itemVariants}
              className="order-2 lg:order-1"
            >
              <h2 className="text-3xl md:text-4xl font-light text-black dark:text-white mb-6 tracking-tight">Send us a Message</h2>
              <p className="text-base text-gray-600 dark:text-gray-300 mb-8 font-light leading-relaxed">
                Fill out the form below and we'll get back to you as soon as possible. We typically respond within 24 hours.
              </p>
              
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-light text-gray-700 dark:text-gray-300 mb-2 tracking-wide">
                      Full Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full border-gray-300 dark:border-gray-700 focus:border-black dark:focus:border-white font-light"
                      placeholder="Ahmed"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-light text-gray-700 dark:text-gray-300 mb-2 tracking-wide">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border-gray-300 dark:border-gray-700 focus:border-black dark:focus:border-white font-light"
                      placeholder="ex@gmail.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-light text-gray-700 dark:text-gray-300 mb-2 tracking-wide">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full border-gray-300 dark:border-gray-700 focus:border-black dark:focus:border-white font-light"
                    placeholder="How can we help you?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-light text-gray-700 dark:text-gray-300 mb-2 tracking-wide">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full border border-gray-300 dark:border-gray-700 focus:border-black dark:focus:border-white resize-none font-light rounded-md px-3 py-2 bg-white dark:bg-black text-black dark:text-white"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <Button
                  onClick={handleSubmit}
                  size="lg"
                  className="w-full sm:w-auto bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black text-sm font-light tracking-wide uppercase px-12 transition-all duration-300 group"
                >
                  Send Message
                  <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="order-1 lg:order-2 lg:pl-12"
            >
              <div className="bg-gray-50 dark:bg-gray-950 p-8 rounded-lg border border-gray-200 dark:border-gray-800">
                <MessageSquare className="h-12 w-12 text-black dark:text-white mb-6" />
                <h3 className="text-2xl font-light text-black dark:text-white mb-4 tracking-tight">Why Contact Us?</h3>
                <ul className="space-y-4">
                  {[
                    "Product inquiries and recommendations",
                    "Order status and tracking",
                    "Returns and exchanges",
                    "Partnership opportunities",
                    "General feedback and suggestions"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white mt-2 flex-shrink-0" />
                      <span className="text-base text-gray-700 dark:text-gray-300 font-light">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 p-6 bg-white dark:bg-black text-white dark:text-black rounded-lg">
                <h4 className="text-lg font-light mb-2 tracking-tight">Need Immediate Help?</h4>
                <p className="text-sm font-light opacity-90 mb-4">
                  Check out our FAQ section for instant answers to common questions.
                </p>
                <Button
  asChild
  variant="outline"
  size="sm"
  className="
    relative overflow-hidden px-6 py-3 text-sm font-medium tracking-wide uppercase rounded-lg
    border border-white text-black
    dark:border-white dark:text-white
    bg-transparent
    transition-all duration-300 ease-in-out
    hover:bg-black hover:text-white
    dark:hover:bg-white dark:hover:text-black
    shadow-sm hover:shadow-md
  "
>
  <Link to="/faq" className="relative z-10">
    Visit FAQ
  </Link>
</Button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="section-padding-x section-padding-y bg-gray-50 dark:bg-gray-950"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="container-max mx-auto">
          <div 
            className="aspect-video w-full rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 shadow-lg relative cursor-pointer group"
            onClick={() => window.open('https://www.google.com/maps/search/?api=1&query=Fouad+Street+Mahatet+El+Raml+Alexandria+Egypt', '_blank')}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3410.842567890123!2d29.9015!3d31.2001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5c4a3e3e3e3e3%3A0x1234567890abcdef!2sFouad%20Street%2C%20Mahatet%20El%20Raml%2C%20Alexandria%2C%20Egypt!5e0!3m2!1sen!2seg!4v1234567890123!5m2!1sen!2seg"
              width="100%"
              height="100%"
              style={{ border: 0, pointerEvents: 'none' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Calle Location - Mahatet El Raml, Alexandria"
            />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
            <div className="absolute top-4 right-4 bg-white dark:bg-black px-4 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <p className="text-sm font-light text-black dark:text-white flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Open in Google Maps
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default ContactPage;