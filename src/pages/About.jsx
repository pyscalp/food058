import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import { Users, Heart, Building, Globe } from 'lucide-react'; // Valid icons for values/mission

/**
 * About page component.
 */
function About() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.section
        className="text-center mb-12"
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
      >
        <h1 className="text-4xl font-serif font-bold text-dark mb-4">Tentang Jaka Samudra</h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Kisah di balik setiap hidangan lezat yang kami sajikan.
        </p>
      </motion.section>

      <motion.section
        className="mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <Card className="p-8">
          <h2 className="text-3xl font-bold text-primary mb-6 text-center">Kisah Kami</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Jaka Samudra Warung Makan berawal dari mimpi sederhana untuk melestarikan kekayaan kuliner Indonesia. Didirikan pada tahun 2010 oleh Ibu Siti, seorang koki rumahan dengan resep turun-temurun dari nenek moyangnya, kami berkomitmen untuk menyajikan hidangan otentik yang kaya rasa dan penuh kenangan. Setiap bumbu diracik dengan cinta, setiap bahan dipilih dengan cermat, memastikan kualitas dan kelezatan yang tak tertandingi.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Sejak hari pertama, kami percaya bahwa makanan adalah jembatan yang menghubungkan hati. Kami tidak hanya menjual makanan, tetapi juga pengalaman, kehangatan, dan nostalgia akan masakan rumahan yang dirindukan. Terima kasih telah menjadi bagian dari perjalanan rasa kami.
          </p>
        </Card>
      </motion.section>

      <motion.section
        className="mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Nilai-nilai Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div variants={itemVariants}>
            <Card className="text-center p-6">
              <Heart size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-dark mb-2">Cinta & Kehangatan</h3>
              <p className="text-gray-600">Setiap hidangan dibuat dengan hati, menyajikan kehangatan seperti masakan ibu di rumah.</p>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="text-center p-6">
              <Building size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-dark mb-2">Kualitas Terbaik</h3>
              <p className="text-gray-600">Kami hanya menggunakan bahan-bahan segar dan berkualitas tinggi dari pemasok lokal terpercaya.</p>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="text-center p-6">
              <Globe size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-dark mb-2">Pelestarian Budaya</h3>
              <p className="text-gray-600">Berkomitmen untuk menjaga dan memperkenalkan kekayaan kuliner tradisional Indonesia.</p>
            </Card>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Tim Kami</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div variants={itemVariants}>
            <Card className="text-center p-6">
              <img src="https://via.placeholder.com/120/D97706/FFFFFF?text=Chef" alt="Chef Jaka" className="rounded-full w-32 h-32 object-cover mx-auto mb-4" />
              <h3 className="text-xl font-bold text-dark">Chef Jaka</h3>
              <p className="text-gray-600">Kepala Koki & Pendiri</p>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="text-center p-6">
              <img src="https://via.placeholder.com/120/16A34A/FFFFFF?text=Manager" alt="Manajer Restoran" className="rounded-full w-32 h-32 object-cover mx-auto mb-4" />
              <h3 className="text-xl font-bold text-dark">Budi Santoso</h3>
              <p className="text-gray-600">Manajer Restoran</p>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="text-center p-6">
              <img src="https://via.placeholder.com/120/FBBF24/FFFFFF?text=Marketing" alt="Marketing" className="rounded-full w-32 h-32 object-cover mx-auto mb-4" />
              <h3 className="text-xl font-bold text-dark">Dewi Lestari</h3>
              <p className="text-gray-600">Pemasaran & Komunikasi</p>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="text-center p-6">
              <img src="https://via.placeholder.com/120/374151/FFFFFF?text=Service" alt="Customer Service" className="rounded-full w-32 h-32 object-cover mx-auto mb-4" />
              <h3 className="text-xl font-bold text-dark">Rina Amelia</h3>
              <p className="text-gray-600">Pelayanan Pelanggan</p>
            </Card>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}

export default About;