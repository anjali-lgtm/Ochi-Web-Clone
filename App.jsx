import React, { useEffect } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

import Navbar from './components/Navbar';
import Landingpage from './components/Landingpage';
import Marquee from './components/Marquee';
import About from './components/About';
import Eyes from './components/Eyes';
import Featured from './components/Featured';
import Cards from './components/Cards';
import Footer from './components/Footer';

const App = () => {
  useEffect(() => {
    const scroll = new LocomotiveScroll({
      el: document.querySelector('#main-container'),
      smooth: true,
    });

    return () => scroll.destroy();
  }, []);

  return (
    <div id="main-container" className="w-full bg-zinc-900">
      <Navbar />
      <div data-scroll-section><Landingpage /></div>
      <div data-scroll-section><Marquee /></div>
      <div data-scroll-section><About /></div>
      <div data-scroll-section><Eyes /></div>
      <div data-scroll-section><Featured /></div>
      <div data-scroll-section><Cards /></div>
      <div data-scroll-section><Footer /></div>
    </div>
  );
};

export default App;
