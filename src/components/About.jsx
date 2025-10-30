import React from 'react';
import { Award, Target, Users, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1496247749665-49cf5b1022e9" 
                alt="Factory Interior" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Secondary Image */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 rounded-xl overflow-hidden shadow-xl border-4 border-white hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1529479627062-5f1f0b88912a" 
                alt="Factory Worker" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <div>
              <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-2">About Us</p>
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                About Dayal Metal
                <span className="block text-red-600 mt-2">Container Factory LLC</span>
              </h2>
            </div>

            <p className="text-lg text-gray-600 leading-relaxed">
              Based in Dubai, Dayal Metal Container Factory LLC specializes in manufacturing high-quality metal containers with precision engineering and modern technology. Our commitment to quality and durability has earned the trust of leading brands across industries.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              With over 25 years of experience, we've established ourselves as a trusted partner for businesses requiring reliable, innovative metal packaging solutions. Our state-of-the-art facility and skilled workforce ensure every product meets the highest standards.
            </p>

            {/* Mini Features */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Certified Quality</p>
                  <p className="text-sm text-gray-600">ISO 9001 Standards</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="text-red-600" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Precision Work</p>
                  <p className="text-sm text-gray-600">99.9% Accuracy</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Expert Team</p>
                  <p className="text-sm text-gray-600">Skilled Professionals</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="text-red-600" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Fast Delivery</p>
                  <p className="text-sm text-gray-600">On-Time Guaranteed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
