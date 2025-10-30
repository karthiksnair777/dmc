import React from 'react';
import { Card, CardContent } from './ui/card';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "Cylindrical Cans",
    description: "Versatile cylindrical metal containers for various industrial and consumer applications",
    image: "https://images.unsplash.com/photo-1599810043200-c98945c36d4d",
    features: ["Multiple sizes available", "Customizable printing", "Leak-proof design"]
  },
  {
    id: 2,
    name: "Lubricant Cans",
    description: "Heavy-duty metal cans designed specifically for lubricant and oil storage",
    image: "https://images.unsplash.com/photo-1697273245417-4191faa0710b",
    features: ["Chemical resistant", "Durable construction", "Professional finish"]
  },
  {
    id: 3,
    name: "Food Cans",
    description: "Food-grade certified metal containers ensuring safety and freshness",
    image: "https://images.unsplash.com/photo-1693168045046-9a4b4f30f1c7",
    features: ["FDA approved", "BPA-free coating", "Long shelf life"]
  },
  {
    id: 4,
    name: "Rectangular Tins",
    description: "Space-efficient rectangular containers perfect for retail packaging",
    image: "https://images.unsplash.com/photo-1599758069393-1b64a75a8289",
    features: ["Stackable design", "Premium appearance", "Custom branding"]
  },
  {
    id: 5,
    name: "Hinged Tins",
    description: "Convenient hinged metal containers with secure closure mechanisms",
    image: "https://images.unsplash.com/photo-1704118549271-64c0a2941803",
    features: ["Easy open/close", "Reusable design", "Elegant finish"]
  },
  {
    id: 6,
    name: "Rectangular Tin Containers",
    description: "Industrial-grade rectangular containers for bulk storage and transport",
    image: "https://images.unsplash.com/photo-1697273245420-95b6d07c0269",
    features: ["Heavy-duty construction", "Large capacity", "Weather resistant"]
  }
];

const ProductsSection = () => {
  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-2">Our Products</p>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
            Premium Metal
            <span className="block text-red-600 mt-2">Container Solutions</span>
          </h2>
          <p className="text-lg text-gray-600">
            Discover our complete range of high-quality metal containers, each designed with precision engineering for specific applications.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card 
              key={product.id} 
              className="group hover:shadow-2xl transition-all duration-300 border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Product Image */}
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Product Info */}
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="pt-2">
                  <button className="flex items-center text-red-600 font-semibold text-sm group-hover:gap-2 transition-all">
                    Learn More
                    <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 lg:p-12 border border-gray-200">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We specialize in creating custom metal container solutions tailored to your specific requirements. Let's discuss your project.
            </p>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center"
            >
              Request Custom Quote
              <ArrowRight className="ml-2" size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
