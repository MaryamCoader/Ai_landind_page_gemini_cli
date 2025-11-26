import React from 'react';
import './App.css';
import AppNavbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Demo from './components/Demo';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <AppNavbar />
      <Hero />
      <Story />
      <Demo />
      <Footer />
    </div>
  );
}

export default App;
