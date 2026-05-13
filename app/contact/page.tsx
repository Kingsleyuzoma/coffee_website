
import Footer from '@/component/Footer';
import Navbar from '@/component/Navbar'



import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

const page = () => {
  return (
    <div>
        <Navbar />
         <section className="min-h-screen bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-orange-600 font-semibold uppercase tracking-wide mt-5">
            Contact Us
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">
            We'd Love To Hear From You
          </h1>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Have questions, feedback, or want to work with us? 
            Send us a message and our team will get back to you as soon as possible.
          </p>
        </div>

        {/* Contact Container */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Contact Info */}
          <div className="bg-white rounded-3xl shadow-lg p-8 space-y-8">

            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Get In Touch
              </h2>

              <p className="text-gray-600 mt-3 leading-relaxed">
                We are always available to assist you with your questions and inquiries.
              </p>
            </div>

            {/* Contact Items */}
            <div className="space-y-6">

              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Phone className="text-orange-600 w-6 h-6" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Phone
                  </h3>
                  <p className="text-gray-600 text-sm">
                    +1 (234) 123-456
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Mail className="text-orange-600 w-6 h-6" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Email
                  </h3>
                  <p className="text-gray-600 text-sm">
                    support@coffee.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <MapPin className="text-orange-600 w-6 h-6" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Address
                  </h3>
                  <p className="text-gray-600 text-sm">
                    123 Coffee Street, New York, USA
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <form className="space-y-6">

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>

                <textarea
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300 resize-none"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-800 transition-all duration-300 active:scale-95"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>

    <Footer />
    </div>
  )
}

export default page