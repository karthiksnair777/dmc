import React from 'react';
import { Cog, Users, Clock, Leaf } from 'lucide-react';
import { features } from '../mock';

const iconMap = {
  "Modern Machinery": Cog,
  "Skilled Workforce": Users,
  "On-time Delivery": Clock,
  "Eco-friendly Materials": Leaf,
};

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-2">
            Why Choose Us
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose
            <span className="block text-red-600 mt-2">Dayal Metal</span>
          </h2>
          <p className="text-lg text-gray-600">
            Experience the difference that expertise, technology, and commitment make in every project.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.title];
            const colors = [
              { bg: 'bg-blue-100', icon: 'text-blue-600', border: 'border-blue-200' },
              { bg: 'bg-red-100', icon: 'text-red-600', border: 'border-red-200' },
              { bg: 'bg-blue-100', icon: 'text-blue-600', border: 'border-blue-200' },
              { bg: 'bg-red-100', icon: 'text-red-600', border: 'border-red-200' },
            ];
            const color = colors[index % colors.length];

            return (
              <div
                key={index}
                className="group text-center space-y-4 p-6 rounded-xl hover:bg-gray-50 transition-all duration-300 cursor-pointer"
              >
                <div
                  className={`w-20 h-20 ${color.bg} rounded-2xl flex items-center justify-center mx-auto border-2 ${color.border} group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                >
                  {Icon && <Icon className={color.icon} size={36} strokeWidth={2} />}
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
