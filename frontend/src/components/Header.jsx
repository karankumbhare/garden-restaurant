import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { restaurantInfo } from '../mock';

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">{restaurantInfo.name}</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
              About
            </button>
            <button onClick={() => scrollToSection('menu')} className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
              Menu
            </button>
            <button onClick={() => scrollToSection('specials')} className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
              Chef's Specials
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
              Gallery
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
              Contact
            </button>
            <button onClick={() => scrollToSection('reservation')} className="btn-primary">
              Reserve Table
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection('home')} className="text-left text-gray-700 hover:text-gray-900 transition-colors font-medium">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="text-left text-gray-700 hover:text-gray-900 transition-colors font-medium">
                About
              </button>
              <button onClick={() => scrollToSection('menu')} className="text-left text-gray-700 hover:text-gray-900 transition-colors font-medium">
                Menu
              </button>
              <button onClick={() => scrollToSection('specials')} className="text-left text-gray-700 hover:text-gray-900 transition-colors font-medium">
                Chef's Specials
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-left text-gray-700 hover:text-gray-900 transition-colors font-medium">
                Gallery
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-gray-700 hover:text-gray-900 transition-colors font-medium">
                Contact
              </button>
              <button onClick={() => scrollToSection('reservation')} className="btn-primary w-full">
                Reserve Table
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};