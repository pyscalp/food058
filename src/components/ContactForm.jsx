import React from 'react';
import { useForm } from 'react-hook-form';
import Button from './Button';
import { Mail, User, MessageCircle } from 'lucide-react'; // Using MessageCircle for Subject

/**
 * @typedef {Object} ContactFormData
 * @property {string} name - The name of the sender.
 * @property {string} email - The email of the sender.
 * @property {string} subject - The subject of the message.
 * @property {string} message - The message content.
 */

/**
 * ContactForm component for user inquiries.
 */
function ContactForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  /**
   * Handles form submission.
   * @param {ContactFormData} data - The form data.
   */
  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

  return (
    <Card className="max-w-xl mx-auto p-8">
      <h3 className="text-2xl font-bold text-dark mb-6 text-center">Kirim Pesan Kepada Kami</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="name" className="sr-only">Nama Lengkap</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              id="name"
              placeholder="Nama Lengkap"
              className={`w-full pl-10 pr-4 py-2 border rounded-md focus:ring-primary focus:border-primary ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
              {...register('name', { required: 'Nama lengkap wajib diisi' })}
            />
          </div>
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="sr-only">Email Anda</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="email"
              id="email"
              placeholder="Email Anda"
              className={`w-full pl-10 pr-4 py-2 border rounded-md focus:ring-primary focus:border-primary ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
              {...register('email', {
                required: 'Email wajib diisi',
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: 'Format email tidak valid',
                },
              })}
            />
          </div>
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="subject" className="sr-only">Subjek</label>
          <div className="relative">
            <MessageCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              id="subject"
              placeholder="Subjek"
              className={`w-full pl-10 pr-4 py-2 border rounded-md focus:ring-primary focus:border-primary ${errors.subject ? 'border-red-500' : 'border-gray-300'}`}
              {...register('subject', { required: 'Subjek wajib diisi' })}
            />
          </div>
          {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>}
        </div>

        <div>
          <label htmlFor="message" className="sr-only">Pesan Anda</label>
          <textarea
            id="message"
            rows="5"
            placeholder="Pesan Anda"
            className={`w-full px-4 py-2 border rounded-md focus:ring-primary focus:border-primary ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
            {...register('message', { required: 'Pesan wajib diisi', minLength: { value: 10, message: 'Pesan terlalu pendek' } })}
          ></textarea>
          {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
        </div>

        <Button type="submit" className="w-full">Kirim Pesan</Button>
      </form>
    </Card>
  );
}

export default ContactForm;