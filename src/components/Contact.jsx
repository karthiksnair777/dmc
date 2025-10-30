import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-2">Contact Us</p>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
            Get in
            <span className="block text-red-600 mt-2">Touch</span>
          </h2>
          <p className="text-lg text-gray-600">
            We'd love to hear from you! Reach out for custom orders, consultations, or collaborations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-2">Email Us</p>
                    <p className="text-blue-600 hover:underline cursor-pointer">aimee.m@dayalmc.com</p>
                    <p className="text-blue-600 hover:underline cursor-pointer">dheepa@dayalmc.com</p>
                    <p className="text-blue-600 hover:underline cursor-pointer">sales@dayalmc.com</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-red-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-2">Call Us</p>
                    <p className="text-gray-700">+971 924-333-4545</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-2">Visit Us</p>
                    <p className="text-gray-700">Dubai, United Arab Emirates</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="rounded-xl overflow-hidden shadow-lg hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1455165814004-1126a7199f9b" 
                alt="Contact" 
                className="w-full h-64 object-cover"
              />
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                  Your Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full border-gray-300 focus:border-blue-600 focus:ring-blue-600 rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                  Your Email *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className="w-full border-gray-300 focus:border-blue-600 focus:ring-blue-600 rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                  Your Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project requirements..."
                  required
                  rows={6}
                  className="w-full border-gray-300 focus:border-blue-600 focus:ring-blue-600 rounded-lg"
                />
              </div>

              <Button 
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Send Message
                <Send className="ml-2" size={20} />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
