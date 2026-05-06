import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Target, Rocket, Users, TrendingUp, Award, Shield, Globe2, Heart, Package, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BlurText from '@/components/ui/BlurText';

const AboutPage = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const stats = [
    { number: "2025", label: "Founded" },
    { number: "∞", label: "Possibilities Ahead" },
    { number: "100%", label: "Commitment" },
    { number: "1", label: "Vision" }
  ];

  const journey = [
    {
      phase: "01",
      title: "The Vision",
      description: "CALLE is being born from a bold vision to redefine modern retail. We're building a platform where quality meets accessibility, where design meets purpose.",
      icon: Rocket
    },
    {
      phase: "02",
      title: "Building the Foundation",
      description: "Currently crafting our infrastructure, curating partnerships, and assembling a team of passionate individuals who believe in our mission.",
      icon: Target
    },
    {
      phase: "03",
      title: "The Launch",
      description: "Soon, we'll unveil our carefully selected collection. Every product will reflect our commitment to excellence and innovation.",
      icon: Sparkles
    },
    {
      phase: "04",
      title: "The Future",
      description: "This is just the beginning. We're building more than a store—we're creating a movement, a community, an experience.",
      icon: TrendingUp
    }
  ];

  const values = [
    {
      icon: Zap,
      title: "Innovation First",
      description: "We're not following trends—we're setting them. Every decision pushes boundaries and challenges conventions."
    },
    {
      icon: Heart,
      title: "Authentic Connection",
      description: "Building genuine relationships with our community is at our core. Your voice shapes our evolution."
    },
    {
      icon: Award,
      title: "Uncompromising Quality",
      description: "Excellence isn't negotiable. We're establishing standards that will define the industry."
    },
    {
      icon: Globe2,
      title: "Global Mindset",
      description: "Though we're just starting, our vision is worldwide. We're thinking globally from day one."
    }
  ];

  const founders = [
    {
      name: "The Founding Team",
      role: "Visionaries & Builders",
      description: "A collective of designers, technologists, and dreamers united by one goal: to create something extraordinary.",
      initials: "FT"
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
    <div 
      className="absolute inset-0" 
      style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px' }}
    ></div>
  </div>

  <div className="container-max mx-auto flex flex-col items-center text-center relative z-10">
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
    >
      <BlurText
        text={`We're Just Getting Started`}
        delay={80}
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
      CALLE is in its genesis. We're not here to fit in—we're here to stand out, to innovate, to build something that matters.
    </motion.p>

    <motion.p 
      className="text-base md:text-lg text-gray-500 dark:text-gray-400 max-w-3xl mx-auto font-light leading-relaxed"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.5 }}
    >
      Every great journey begins with a single step. This is ours.
    </motion.p>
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="text-center"
                variants={itemVariants}
              >
                <h3 className="text-5xl md:text-6xl font-light text-black dark:text-white mb-2 tracking-tight">{stat.number}</h3>
                <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 font-light uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="section-padding-x section-padding-y bg-white dark:bg-black"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="container-max mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-light text-black dark:text-white mb-6 tracking-tight">Our Journey</h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
            Every revolution starts with an idea. Here's how we're turning ours into reality.
          </p>
        </div>
        <div className="container-max mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {journey.map((item, index) => (
              <motion.div 
                key={index}
                className="relative group"
                variants={itemVariants}
              >
                <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-black to-gray-300 dark:from-white dark:to-gray-700 opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="pl-8 pr-4 py-6">
                  <div className="flex items-start gap-6 mb-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-full bg-black dark:bg-white flex items-center justify-center group-hover:scale-110 transition-transform">
                      <item.icon className="w-7 h-7 text-white dark:text-black" />
                    </div>
                    <div className="flex-grow">
                      <span className="text-xs font-light text-gray-400 dark:text-gray-600 uppercase tracking-widest">Phase {item.phase}</span>
                      <h3 className="text-2xl font-light text-black dark:text-white mb-3 tracking-tight">{item.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 font-light leading-relaxed pl-20">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section 
        className="section-padding-x section-padding-y bg-black dark:bg-white text-white dark:text-black"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="container-max mx-auto">
          <h2 className="text-3xl md:text-5xl font-light mb-16 text-center tracking-tight">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div 
                key={index}
                className="text-center group"
                variants={itemVariants}
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white dark:bg-black mb-6 group-hover:scale-110 transition-transform">
                  <value.icon className="w-10 h-10 text-black dark:text-white" />
                </div>
                <h3 className="text-xl font-light mb-3 tracking-tight">{value.title}</h3>
                <p className="text-sm opacity-80 font-light leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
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
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-light text-black dark:text-white mb-16 text-center tracking-tight">The People Behind Calle</h2>
            {founders.map((founder, index) => (
              <motion.div 
                key={index}
                className="text-center"
                variants={itemVariants}
              >
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-8 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center border-4 border-gray-300 dark:border-gray-700 shadow-2xl">
                  <span className="text-6xl font-light text-gray-500 dark:text-gray-400">{founder.initials}</span>
                </div>
                <h3 className="text-3xl font-light text-black dark:text-white mb-2 tracking-tight">{founder.name}</h3>
                <p className="text-lg text-gray-500 dark:text-gray-500 mb-6 font-light">{founder.role}</p>
                <p className="text-base text-gray-600 dark:text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">{founder.description}</p>
              </motion.div>
            ))}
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
        <div className="container-max mx-auto text-center">
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl md:text-5xl font-light text-black dark:text-white mb-6 tracking-tight">
              The Best Is Yet to Come
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto font-light leading-relaxed mb-12">
              We're in the early chapters of our story. Join us as we build something remarkable—a brand that doesn't just sell products, but creates experiences, fosters community, and pushes boundaries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black group text-sm font-light tracking-wide uppercase px-8 transition-all duration-300">
                <Link to="/products">
                  Explore What's Coming <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-2 border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black group text-sm font-light tracking-wide uppercase px-8 transition-all duration-300">
                <Link to="/contact">
                  Get in Touch <Users className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section 
        className="section-padding-x section-padding-y bg-black dark:bg-white text-white dark:text-black"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container-max mx-auto text-center">
          <motion.div variants={itemVariants} className="mb-8">
            <Rocket className="w-20 h-20 mx-auto mb-6 opacity-80" />
          </motion.div>
          <motion.h2 className="text-3xl md:text-5xl font-light mb-6 tracking-tight" variants={itemVariants}>
            Be Part of Our Beginning
          </motion.h2>
          <motion.p className="text-base md:text-lg mb-10 max-w-2xl mx-auto font-light leading-relaxed opacity-80" variants={itemVariants}>
            The most exciting journeys are shared. Subscribe to follow our progress, be the first to know about our launch, and help shape what CALLE becomes.
          </motion.p>
          <motion.form 
            className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3"
            variants={itemVariants}
          >
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-6 py-4 rounded-full bg-white/10 dark:bg-black/10 border border-white/20 dark:border-black/20 placeholder-white/50 dark:placeholder-black/50 text-white dark:text-black focus:outline-none focus:ring-2 focus:ring-white/50 dark:focus:ring-black/50 font-light"
            />
            <Button type="submit" size="lg" className="bg-white hover:bg-gray-200 text-black dark:bg-black dark:hover:bg-gray-800 dark:text-white text-sm font-light tracking-wide uppercase px-8 transition-all duration-300 whitespace-nowrap">
              Join the Journey
            </Button>
          </motion.form>
        </div>
      </motion.section>
    </div>
  );
};

export default AboutPage;