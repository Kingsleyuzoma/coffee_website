import Footer from "@/component/Footer"
import Navbar from "@/component/Navbar"
import { assets } from "@/public/assests/assests"
import Image from "next/image"
import Link from "next/link"

const page = () => {
  return (
    <div>
      <Navbar />
      
       <section className="min-h-screen bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div>
            <p className="text-orange-600 font-semibold uppercase tracking-wide">
              About Us
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 leading-tight">
              Brewing Happiness One Cup at a Time
            </h1>

            <p className="mt-6 text-gray-600 leading-relaxed text-sm md:text-base">
              We are passionate about delivering premium quality coffee made from
              carefully selected beans sourced from the best farms around the world.
              Our mission is to create unforgettable coffee experiences for every customer.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed text-sm md:text-base">
              From roasting to brewing, every process is handled with dedication,
              ensuring every sip is rich, smooth, and satisfying.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition-all duration-300">
                Learn More
              </button>

              <button className="border border-black text-black px-6 py-3 rounded-xl hover:bg-black hover:text-white transition-all duration-300">
                <Link href="/contact">Contact Us</Link>
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="relative w-full h-400px md:h-500px">
            <Image
              src={assets.coffee1}
              alt="Coffee Shop"
              fill
              className="object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-all duration-300">
            <h2 className="text-3xl font-bold text-orange-600">10+</h2>
            <p className="text-gray-600 mt-2 text-sm">Years Experience</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-all duration-300">
            <h2 className="text-3xl font-bold text-orange-600">50K+</h2>
            <p className="text-gray-600 mt-2 text-sm">Happy Customers</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-all duration-300">
            <h2 className="text-3xl font-bold text-orange-600">100%</h2>
            <p className="text-gray-600 mt-2 text-sm">Organic Coffee</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-all duration-300">
            <h2 className="text-3xl font-bold text-orange-600">24/7</h2>
            <p className="text-gray-600 mt-2 text-sm">Customer Support</p>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Meet Our Team
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Our passionate team works hard every day to bring you the best coffee experience possible.
          </p>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            
            {/* Team Member */}
            {[
              {
                name: "John Carter",
                role: "Founder",
                image:
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500",
              },
              {
                name: "Sophia Lee",
                role: "Coffee Expert",
                image:
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500",
              },
              {
                name: "Daniel Smith",
                role: "Manager",
                image:
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500",
              },
            ].map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative w-full h-80">
                  <Image
                   src={assets.coffee3} alt="Coffee Hero"
                  className="rounded-full object-cover"
                    fill
                  
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {member.name}
                  </h3>

                  <p className="text-orange-600 mt-2">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>

    <Footer />
    </div>
  )
}

export default page