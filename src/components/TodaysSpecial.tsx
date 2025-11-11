import { motion } from 'motion/react';
import { Star, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TodaysSpecial() {
  const whatsappNumber = '919876543210';
  const specialMessage = encodeURIComponent('Hello! I would like to order Dal Baati Churma special.');

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-orange-600 text-white px-4 py-2 rounded-full mb-4">
            ⭐ Today's Special
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-4">
            Authentic Rajasthani Dal Baati Churma
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the royal taste of Rajasthan with our signature dish, prepared with traditional methods and authentic spices.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-64 md:h-full min-h-[400px]"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1708674454070-0e8fbd05506f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWwlMjBiYWF0aSUyMGNodXJtYSUyMHJhamFzdGhhbml8ZW58MXx8fHwxNzYyODQzMDA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Dal Baati Churma"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-orange-600 text-white px-4 py-2 rounded-full flex items-center space-x-1">
              <Star className="w-4 h-4 fill-white" />
              <span>Chef's Special</span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-12"
          >
            <h3 className="text-2xl md:text-3xl text-gray-900 mb-4">
              What Makes It Special?
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start space-x-3">
                <span className="text-orange-600 mt-1">✓</span>
                <span className="text-gray-700">Traditional Rajasthani recipe passed down through generations</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-orange-600 mt-1">✓</span>
                <span className="text-gray-700">Baati baked to perfection in traditional style</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-orange-600 mt-1">✓</span>
                <span className="text-gray-700">Five types of dal cooked with aromatic spices</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-orange-600 mt-1">✓</span>
                <span className="text-gray-700">Sweet churma made with jaggery and desi ghee</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-orange-600 mt-1">✓</span>
                <span className="text-gray-700">Served with homemade pickles and papad</span>
              </li>
            </ul>

            <div className="bg-orange-50 p-4 rounded-xl mb-6">
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl text-orange-600">₹299</span>
                <span className="text-gray-500 line-through">₹399</span>
                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">25% OFF</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Serves 1-2 people • Limited availability</p>
            </div>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${specialMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-2 bg-orange-600 text-white px-8 py-4 rounded-full hover:bg-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Order Now on WhatsApp</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
