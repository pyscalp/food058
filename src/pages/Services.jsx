import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { Utensils, ChefHat, Package, Coffee, Milk, Soup, Fish, Leaf, Sparkles } from 'lucide-react'; // More valid icons

/**
 * Services page component.
 */
function Services() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const menuItems = [
    { icon: 'Utensils', title: 'Nasi Goreng Spesial', description: 'Nasi goreng dengan bumbu rahasia, telur, ayam, dan kerupuk.', price: 'Rp 25.000' },
    { icon: 'ChefHat', title: 'Ayam Bakar Madu', description: 'Ayam bakar empuk dengan olesan madu manis gurih.', price: 'Rp 35.000' },
    { icon: 'Soup', title: 'Soto Betawi', description: 'Soto khas Betawi dengan kuah santan kental, daging sapi, dan emping.', price: 'Rp 30.000' },
    { icon: 'Fish', title: 'Ikan Bakar Jimbaran', description: 'Ikan segar dibakar dengan bumbu khas Jimbaran, Bali.', price: 'Rp 45.000' },
    { icon: 'Leaf', title: 'Gado-Gado', description: 'Salad sayuran segar dengan bumbu kacang melimpah.', price: 'Rp 20.000' },
    { icon: 'Coffee', title: 'Es Kopi Susu', description: 'Perpaduan kopi pilihan dengan susu segar dan gula aren.', price: 'Rp 18.000' },
    { icon: 'Milk', title: 'Es Teh Manis', description: 'Minuman klasik penyegar dahaga.', price: 'Rp 10.000' },
  ];

  const cateringFeatures = [
    { icon: 'Sparkles', title: 'Menu Kustom', description: 'Fleksibel menyesuaikan menu sesuai selera dan kebutuhan acara Anda.' },
    { icon: 'Users', title: 'Pelayanan Profesional', description: 'Tim kami siap memberikan pelayanan terbaik untuk kelancaran acara Anda.' },
    { icon: 'Clock', title: 'Pengiriman Tepat Waktu', description: 'Kami menjamin hidangan tiba di lokasi acara Anda sesuai jadwal.' },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.section
        className="text-center mb-12"
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
      >
        <h1 className="text-4xl font-serif font-bold text-dark mb-4">Layanan & Menu Kami</h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Jelajahi beragam hidangan lezat dan layanan katering profesional dari Jaka Samudra Warung Makan.
        </p>
      </motion.section>

      {/* Menu Section */}
      <motion.section
        className="mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Menu Andalan</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <ServiceCard
                icon={item.icon}
                title={item.title}
                description={item.description}
                price={item.price}
              />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Catering Section */}
      <motion.section
        className="mb-16 bg-accent py-12 rounded-lg"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Layanan Katering</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto text-center mb-8">
          Kami menyediakan layanan katering untuk berbagai acara, memastikan hidangan lezat dan pengalaman tak terlupakan bagi tamu Anda.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          {cateringFeatures.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <ServiceCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button to="/contact" variant="primary">
            Pesan Katering Sekarang
          </Button>
        </div>
      </motion.section>

      {/* Other Services / Features */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Fitur Tambahan</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div variants={itemVariants}>
            <ServiceCard
              icon="Package"
              title="Pesan Antar Cepat"
              description="Nikmati hidangan favorit Anda di rumah dengan layanan pesan antar yang cepat dan terpercaya."
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <ServiceCard
              icon="Calendar"
              title="Reservasi Meja"
              description="Rencanakan kunjungan Anda dengan mudah melalui sistem reservasi meja online kami."
            />
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}

export default Services;