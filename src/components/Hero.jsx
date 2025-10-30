import React from 'react';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-20 min-h-screen bg-white">
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Precision Metal Packaging
                <span className="block text-red-600 mt-2">Tailored to Your Needs</span>
              </h1>
              <p className="text-lg lg:text-xl text-gray-600 max-w-xl">
                Expert manufacturing of high-quality metal containers for industrial and consumer applications.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                Order Now
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button 
                onClick={() => scrollToSection('contact')}
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg rounded-lg transition-all duration-300"
              >
                Get a Free Consultation
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <p className="text-3xl lg:text-4xl font-bold text-red-600">25+</p>
                <p className="text-sm text-gray-600 mt-1">Years Experience</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <p className="text-3xl lg:text-4xl font-bold text-blue-600">50+</p>
                <p className="text-sm text-gray-600 mt-1">Projects Monthly</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <p className="text-3xl lg:text-4xl font-bold text-red-600">1000+</p>
                <p className="text-sm text-gray-600 mt-1">Satisfied Clients</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1738162837451-2041c1418f54" 
                alt="Laser Cutting Metal" 
                className="w-full h-[500px] lg:h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent"></div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
              <p className="text-sm text-gray-600">Certified Quality</p>
              <p className="text-2xl font-bold text-blue-600">ISO 9001</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
