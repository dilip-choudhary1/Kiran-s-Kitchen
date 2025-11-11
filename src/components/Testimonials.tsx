import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Working Professional',
    image: '👩',
    rating: 5,
    text: 'The tiffin service has been a lifesaver! After a long day at work, coming home to fresh, homemade food is such a blessing. The Dal Baati Churma is absolutely divine!',
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    role: 'Software Engineer',
    image: '👨',
    rating: 5,
    text: 'Best North Indian food in the area! Their Paneer Butter Masala reminds me of my mother\'s cooking. Quality and taste are consistently excellent.',
  },
  {
    id: 3,
    name: 'Anita Patel',
    role: 'Homemaker',
    image: '👩',
    rating: 5,
    text: 'I order from DK Home Made Food for family gatherings. Everyone loves their authentic taste. The portions are generous and delivery is always on time.',
  },
  {
    id: 4,
    name: 'Vikram Singh',
    role: 'Student',
    image: '👨',
    rating: 5,
    text: 'As a student living away from home, this place gives me the comfort of home-cooked food. Affordable, delicious, and always fresh. Highly recommended!',
  },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-orange-600 text-white px-4 py-2 rounded-full mb-4">
            ⭐ Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our happy customers who enjoy our food every day
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-orange-100" />
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="text-lg text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-orange-500 fill-orange-500" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed relative z-10">
                "{testimonial.text}"
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-white px-8 py-4 rounded-2xl shadow-md">
            <div className="flex items-center justify-center space-x-6">
              <div>
                <p className="text-3xl text-orange-600 mb-1">4.9/5</p>
                <p className="text-sm text-gray-600">Average Rating</p>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <p className="text-3xl text-orange-600 mb-1">500+</p>
                <p className="text-sm text-gray-600">Happy Customers</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
