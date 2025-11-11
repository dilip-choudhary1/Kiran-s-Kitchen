import { motion } from 'motion/react';
import { CheckCircle2, Truck, Clock, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TiffinService() {
  const whatsappNumber = '919876543210';
  const tiffinMessage = encodeURIComponent('Hello! I would like to subscribe to the dinner tiffin service.');

  const features = [
    'Fresh dinner delivered daily to your doorstep',
    'FREE home delivery included',
    '1 Sabzi (vegetable curry)',
    '1 Dal (lentil curry)',
    '4 Fresh Rotis',
    'Steamed Rice',
    'Fresh Salad',
    'Sweet of the day',
  ];

  const benefits = [
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Free Delivery',
      description: 'No delivery charges for tiffin subscribers',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'On Time',
      description: 'Dinner delivered between 7-8 PM daily',
    },
    {
      icon: <CheckCircle2 className="w-6 h-6" />,
      title: 'Healthy & Fresh',
      description: 'Prepared fresh daily with quality ingredients',
    },
  ];

  return (
    <section id="tiffin" className="py-16 md:py-24 bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-orange-600 text-white px-4 py-2 rounded-full mb-4">
            🍱 Tiffin Service
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-4">
            Daily Dinner Tiffin Service
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Enjoy wholesome, home-cooked dinner delivered to your doorstep every evening. 
            Perfect for working professionals and families.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center mb-12">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1672477179695-7276b0602fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3J0aCUyMGluZGlhbiUyMGZvb2QlMjB0aGFsaXxlbnwxfHx8fDE3NjI4NDMwMDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Tiffin Meal"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-orange-600 text-white p-6 rounded-2xl shadow-xl">
              <div className="text-center">
                <p className="text-sm opacity-90">Starting from</p>
                <p className="text-3xl">₹120</p>
                <p className="text-xs opacity-90">per day</p>
              </div>
            </div>
          </motion.div>

          {/* Right - Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl text-gray-900 mb-6">
              What's Included in Your Tiffin?
            </h3>
            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
              <h4 className="text-lg mb-4">Subscription Plans</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Daily (1 day)</span>
                  <span className="text-orange-600">₹140/day</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Weekly (7 days)</span>
                  <span className="text-orange-600">₹130/day</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Monthly (30 days)</span>
                  <div className="text-right">
                    <span className="text-orange-600">₹120/day</span>
                    <span className="block text-xs text-green-600">Best Value!</span>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${tiffinMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-2 bg-orange-600 text-white px-8 py-4 rounded-full hover:bg-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Subscribe Now</span>
            </a>
          </motion.div>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-md text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-600 rounded-full mb-4">
                {benefit.icon}
              </div>
              <h4 className="text-xl text-gray-900 mb-2">{benefit.title}</h4>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
