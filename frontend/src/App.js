import React from 'react';
import './App.css';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ChefSpecials } from './components/ChefSpecials';
import { Menu } from './components/Menu';
import { Reservation } from './components/Reservation';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { SpecialOffers } from './components/SpecialOffers';
import { Hours } from './components/Hours';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <ChefSpecials />
      <Menu />
      <Reservation />
      <Gallery />
      <Testimonials />
      <SpecialOffers />
      <Hours />
      <Contact />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;