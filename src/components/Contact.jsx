import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = React.useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    eventType: 'Wedding',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { firstName, lastName, email, mobile, eventType, message } = formData;

    // Format the WhatsApp message
    const whatsappMessage = `*New Inquiry for Sri Nirmala Caterings*%0a%0a` +
      `*Name:* ${firstName} ${lastName}%0a` +
      `*Email:* ${email}%0a` +
      `*Mobile:* ${mobile}%0a` +
      `*Event Type:* ${eventType}%0a` +
      `*Message:* ${message}`;

    const phoneNumber = '919440928164'; // Krishna Reddy's Phone
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-primary-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          // ... (rest of the code remains similar, but inputs need value and onChange)
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-stone-900 mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Ready to plan your next big event? Contact Sri Nirmala Caterings today and let us take care of the rest.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-primary-100">

          {/* Contact Information */}
          <div className="bg-primary-900 text-white p-10 lg:p-12">
            <h3 className="text-3xl font-bold mb-8">Contact Information</h3>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary-600/20 p-3 rounded-full">
                  <MapPin className="text-primary-400 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-primary-50/80 leading-relaxed">
                    Mallapur,<br />
                    Hyderabad, Telangana,<br />
                    Pincode 500076
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-primary-600/20 p-3 rounded-full">
                  <Phone className="text-primary-400 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                  <p className="text-primary-50/80">+91 9440928164</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-primary-600/20 p-3 rounded-full">
                  <Mail className="text-primary-400 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Address</h4>
                  <p className="text-primary-50/80">krishnareddy89865@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-primary-600/20 p-3 rounded-full">
                  <Clock className="text-primary-400 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Working Hours</h4>
                  <p className="text-primary-50/80">Everyday: 8:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="mt-16 relative">
              <div className="absolute -bottom-24 -right-24 w-64 h-64 border-4 border-primary-500/20 rounded-full"></div>
            </div>
          </div>

          <div className="p-10 lg:p-12">
            <h3 className="text-2xl font-bold text-stone-900 mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-stone-700 mb-2">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow bg-stone-50 focus:bg-white"
                    placeholder="John"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-stone-700 mb-2">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow bg-stone-50 focus:bg-white"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow bg-stone-50 focus:bg-white"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="mobile" className="block text-sm font-medium text-stone-700 mb-2">Mobile Number</label>
                  <input
                    type="tel"
                    id="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow bg-stone-50 focus:bg-white"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="eventType" className="block text-sm font-medium text-stone-700 mb-2">Event Type</label>
                <select
                  id="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow bg-stone-50 focus:bg-white"
                >
                  <option value="Wedding">Wedding</option>
                  <option value="Corporate Event">Corporate Event</option>
                  <option value="Private Party">Private Party</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">Your Message</label>
                <textarea
                  id="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow bg-stone-50 focus:bg-white resize-none"
                  placeholder="Tell us about your event..."
                  required
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-primary-600 text-white font-bold py-4 rounded-lg shadow-md hover:bg-primary-700 transition-colors"
              >
                Send Request via WhatsApp
              </motion.button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
