import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export function ContactPage() {
  return (
    <div className="min-h-screen pt-20 bg-[#F0EFEE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-[#050303] mb-6">Get in Touch</h1>
          <p className="text-xl text-[#6E6D6D]">
            We're here to help with any questions about our jewelry
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-serif text-[#050303] mb-6">Contact Information</h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-[#93634A] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium text-[#050303] mb-1">Visit Our Showroom</h3>
                    <p className="text-[#6E6D6D]">
                      123 Jewelry Lane<br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-[#93634A] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium text-[#050303] mb-1">Call Us</h3>
                    <a href="tel:+1234567890" className="text-[#6E6D6D] hover:text-[#93634A]">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-[#93634A] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium text-[#050303] mb-1">Email Us</h3>
                    <a href="mailto:info@lumiere.com" className="text-[#6E6D6D] hover:text-[#93634A]">
                      info@lumiere.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-[#93634A] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium text-[#050303] mb-1">Business Hours</h3>
                    <p className="text-[#6E6D6D]">
                      Monday - Friday: 10:00 AM - 7:00 PM<br />
                      Saturday: 11:00 AM - 6:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-serif text-[#050303] mb-4">Why Choose Lumière?</h2>
              <ul className="space-y-3 text-[#6E6D6D]">
                <li className="flex items-start">
                  <span className="text-[#93634A] mr-2">✓</span>
                  Lifetime warranty on all pieces
                </li>
                <li className="flex items-start">
                  <span className="text-[#93634A] mr-2">✓</span>
                  Free resizing and cleaning services
                </li>
                <li className="flex items-start">
                  <span className="text-[#93634A] mr-2">✓</span>
                  Certified gemstones and metals
                </li>
                <li className="flex items-start">
                  <span className="text-[#93634A] mr-2">✓</span>
                  Custom design consultation available
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-serif text-[#050303] mb-6">Send Us a Message</h2>

            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#6E6D6D] mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border border-[#C9C1B6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93634A]"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#6E6D6D] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-[#C9C1B6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93634A]"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[#6E6D6D] mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 border border-[#C9C1B6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93634A]"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[#6E6D6D] mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-3 border border-[#C9C1B6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93634A]"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#6E6D6D] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className="w-full px-4 py-3 border border-[#C9C1B6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93634A]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#93634A] text-white px-6 py-4 rounded-lg font-medium hover:bg-[#623620] transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
