import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  isVeg: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Paneer Butter Masala',
    description: 'Creamy tomato-based curry with soft paneer cubes',
    price: '₹180',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5lZXIlMjB0aWtrYSUyMG1hc2FsYXxlbnwxfHx8fDE3NjI3NTk4MTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Curry',
    isVeg: true,
  },
  {
    id: 2,
    name: 'Dal Makhani',
    description: 'Slow-cooked black lentils in rich, buttery gravy',
    price: '₹150',
    image: 'https://images.unsplash.com/photo-1672477179695-7276b0602fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3J0aCUyMGluZGlhbiUyMGZvb2QlMjB0aGFsaXxlbnwxfHx8fDE3NjI4NDMwMDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Dal',
    isVeg: true,
  },
  {
    id: 3,
    name: 'Tandoori Roti (4 pcs)',
    description: 'Fresh whole wheat flatbreads from tandoor',
    price: '₹40',
    image: 'https://images.unsplash.com/photo-1601387434127-20979856e76e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjByb3RpJTIwY2hhcGF0aXxlbnwxfHx8fDE3NjI4NDMwMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Bread',
    isVeg: true,
  },
  {
    id: 4,
    name: 'Veg Biryani',
    description: 'Aromatic basmati rice with mixed vegetables and spices',
    price: '₹160',
    image: 'https://images.unsplash.com/photo-1666190092689-e3968aa0c32c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ5YW5pJTIwcmljZSUyMGluZGlhbnxlbnwxfHx8fDE3NjI4NDMwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Rice',
    isVeg: true,
  },
  {
    id: 5,
    name: 'Palak Paneer',
    description: 'Cottage cheese in spinach gravy with Indian spices',
    price: '₹170',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5lZXIlMjB0aWtrYSUyMG1hc2FsYXxlbnwxfHx8fDE3NjI3NTk4MTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Curry',
    isVeg: true,
  },
  {
    id: 6,
    name: 'Jeera Rice',
    description: 'Fragrant basmati rice tempered with cumin',
    price: '₹100',
    image: 'https://images.unsplash.com/photo-1666190092689-e3968aa0c32c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ5YW5pJTIwcmljZSUyMGluZGlhbnxlbnwxfHx8fDE3NjI4NDMwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Rice',
    isVeg: true,
  },
];

export function Menu() {
  const whatsappNumber = '919876543210';

  const handleOrderClick = (itemName: string) => {
    const message = encodeURIComponent(`Hello! I would like to order ${itemName} from DK Home Made Food.`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <section id="menu" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-4">
            🍽️ Our Menu
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-4">
            North Indian Delicacies
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Freshly prepared dishes with authentic flavors and homemade goodness. All items available for takeaway.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-green-600 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
                  <span className="w-2 h-2 bg-green-300 rounded-full"></span>
                  <span>Veg</span>
                </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-orange-600">{item.price}</span>
                </div>
              </div>
              
              <div className="p-5">
                <span className="text-xs text-orange-600 uppercase tracking-wide">
                  {item.category}
                </span>
                <h3 className="text-xl text-gray-900 mt-1 mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {item.description}
                </p>
                
                <button
                  onClick={() => handleOrderClick(item.name)}
                  className="w-full flex items-center justify-center space-x-2 bg-orange-600 text-white px-4 py-3 rounded-full hover:bg-orange-700 transition-colors duration-200"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order Now</span>
                </button>
              </div>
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
          <p className="text-gray-600 mb-4">
            Can't find what you're looking for? We can customize dishes as per your taste!
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello! I would like to know more about custom orders.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-orange-600 hover:text-orange-700 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Contact us for custom orders</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
