"use client";
import Footer from '@/component/Footer';
import Navbar from '@/component/Navbar';
import { assets } from '@/public/assests/assests';
import Image from 'next/image';
import { FaArrowUp } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Coffee Lover",
    image: assets.coffee1,
    message:
      "The coffee quality is absolutely amazing. Every cup feels fresh and premium. Highly recommended!",
  },
  {
    id: 2,
    name: "Michael Brown",
    role: "Entrepreneur",
    image: assets.coffee2,
    message:
      "Fast delivery and excellent taste. This is now my favorite coffee brand without a doubt.",
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Designer",
    image: assets.coffee3,
    message:
      "I love the smooth flavor and aroma. The customer service was also fantastic!",
  },
];




const page = () => {
  return (
    <div>
      <Navbar />
      <section className="min-h-screen bg-gray-100 py-16 px-6">
      {/* Heading */}
      <div className="max-w-7xl mx-auto text-center mb-14">
        <h1 className="mt-5 text-4xl md:text-5xl font-bold text-gray-900">
          What Our Customers Say
        </h1>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
          Hear from our happy customers who enjoy our premium coffee every day.
        </p>
      </div>

      {/* Testimonial Cards */}
      <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-white rounded-3xl shadow-lg p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            {/* User Info */}
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16">
                <Image
                 src={testimonial.image} alt="Coffee Hero"
                  className="rounded-full object-cover"  width={64} height={64}
                />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {testimonial.name}
                </h2>

                <p className="text-sm text-gray-500">
                  {testimonial.role}
                </p>
              </div>
            </div>

            {/* Message */}
            <p className="mt-6 text-gray-600 leading-relaxed text-sm md:text-base">
              “{testimonial.message}”
            </p>

            {/* Stars */}
            <div className="flex items-center gap-1 mt-6 text-yellow-400 text-xl">
              ★ ★ ★ ★ ★
            </div>
          </div>
        ))}
      </div>
    </section>

    <Footer />
      {/* <FaArrowUp size={60} /> */}
      
    </div>
  )
}

export default page