import React from 'react';
import { Card, CardContent } from './ui/card';
import { Wrench, Layers, TrendingUp } from 'lucide-react';

const servicesData = [
  {
    id: 1,
    icon: Wrench,
    title: "Services & Accessories",
    description: "Crimping tool for conical pails — the main priority of our company is to be customer oriented. Our marketing department constantly stays in touch with clients, forecasting their needs and demands through regular product reviews.",
    image: "https://images.unsplash.com/photo-1596658591534-591d75e2f2f7",
    color: "red"
  },
  {
    id: 2,
    icon: Layers,
    title: "Printed Tinplate Sheets",
    description: "Our advanced machinery and expertise enable us to offer an extensive range of printed tinplates with high-resolution graphics and vibrant colors. Our unique design elements help brands meet specific aesthetic and functional needs.",
    image: "https://images.unsplash.com/photo-1693031630177-b897fb9d7154",
    color: "blue"
  },
  {
    id: 3,
    icon: TrendingUp,
    title: "Future Orientation",
    description: "DMC currently produces round and rectangular metal cans. Looking forward, the company aims to expand capacity to produce a wider range of products, including 200L steel drums and plastic pails to meet the evolving demands of a dynamic packaging industry.",
    image: "https://images.pexels.com/photos/8438976/pexels-photo-8438976.jpeg",
    color: "red"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gray-600 font-medium text-sm mb-3 tracking-wide">
            Driven by Innovation. Focused on Your Packaging Needs.
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold mb-4" style={{ color: '#0033A0' }}>
            Services & Accessories
          </h2>
          <div className="w-24 h-1 mx-auto mt-4" style={{ backgroundColor: '#E10600' }}></div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            const iconColor = service.color === 'red' ? '#E10600' : '#0033A0';
            const hoverBorderColor = service.color === 'red' ? 'hover:border-[#E10600]' : 'hover:border-[#0033A0]';
            
            return (
              <Card 
                key={service.id} 
                className={`group bg-white hover:shadow-2xl transition-all duration-300 border-2 border-gray-200 ${hoverBorderColor} rounded-xl overflow-hidden cursor-pointer hover:-translate-y-1`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Service Image */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent"></div>
                  
                  {/* Icon Overlay */}
                  <div 
                    className="absolute top-4 right-4 w-12 h-12 rounded-lg flex items-center justify-center backdrop-blur-sm"
                    style={{ backgroundColor: `${iconColor}20` }}
                  >
                    <Icon 
                      size={24} 
                      style={{ color: iconColor }} 
                      strokeWidth={2.5}
                    />
                  </div>
                </div>

                <CardContent className="p-6 space-y-4">
                  {/* Title */}
                  <h3 
                    className="text-xl font-bold leading-tight"
                    style={{ color: '#0033A0' }}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {/* Hover Indicator */}
                  <div className="pt-2">
                    <div 
                      className="h-1 w-0 group-hover:w-full transition-all duration-300 rounded-full"
                      style={{ backgroundColor: iconColor }}
                    ></div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <div className="mt-16 text-center max-w-4xl mx-auto">
          <div className="bg-white border-2 border-gray-200 rounded-xl p-8 shadow-md">
            <p className="text-gray-700 text-lg leading-relaxed">
              At <span className="font-bold" style={{ color: '#0033A0' }}>Dayal Metal Container LLC</span>, 
              we combine <span className="font-semibold" style={{ color: '#E10600' }}>cutting-edge technology</span> with 
              <span className="font-semibold" style={{ color: '#E10600' }}> decades of expertise</span> to deliver 
              packaging solutions that meet the highest standards of quality and innovation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
