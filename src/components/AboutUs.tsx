import { motion } from 'motion/react';
import { Heart, Award, Users, Leaf } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutUs() {
  const values = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Made with Love',
      description: 'Every dish is prepared with care and passion, just like home',
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Authentic Recipes',
      description: 'Traditional North Indian recipes passed through generations',
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: 'Fresh Ingredients',
      description: 'Only the finest, freshest ingredients in every meal',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Customer First',
      description: 'Your satisfaction and health is our top priority',
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-4">
              👨‍🍳 About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-6">
              Bringing Home-Cooked Goodness to Your Table
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>
                At <span className="text-orange-600">DK Home Made Food</span>, we believe that nothing beats the taste 
                of authentic, home-cooked meals. Started with a passion for traditional North Indian cuisine, 
                we've been serving wholesome, delicious food that reminds you of home.
              </p>
              <p>
                Our specialty lies in preparing authentic Rajasthani delicacies, with our signature 
                <span className="text-orange-600"> Dal Baati Churma</span> being a customer favorite. 
                Every dish is crafted using traditional methods, quality ingredients, and lots of love.
              </p>
              <p>
                Whether you're craving a hearty meal or looking for a reliable tiffin service for your daily 
                dinner, we're here to serve you fresh, homely food that nourishes both body and soul.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-orange-50 p-4 rounded-xl">
                <p className="text-3xl text-orange-600 mb-1">500+</p>
                <p className="text-sm text-gray-600">Happy Customers</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl">
                <p className="text-3xl text-orange-600 mb-1">1000+</p>
                <p className="text-sm text-gray-600">Orders Delivered</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl">
                <p className="text-3xl text-orange-600 mb-1">50+</p>
                <p className="text-sm text-gray-600">Menu Items</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl">
                <p className="text-3xl text-orange-600 mb-1">100%</p>
                <p className="text-sm text-gray-600">Vegetarian</p>
              </div>
            </div>
          </motion.div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1745429523635-ad375f836bf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBob21lJTIwa2l0Y2hlbnxlbnwxfHx8fDE3NjI4NDMwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Indian Kitchen"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl">👨‍🍳</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Prepared by</p>
                  <p className="text-gray-900">Expert Chefs</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl md:text-3xl text-gray-900 mb-4">
            Our Values
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            What makes us different and why customers trust us for their daily meals
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-600 text-white rounded-full mb-4">
                {value.icon}
              </div>
              <h4 className="text-lg text-gray-900 mb-2">{value.title}</h4>
              <p className="text-sm text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
