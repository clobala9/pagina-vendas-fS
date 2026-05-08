/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black selection:bg-brand selection:text-white relative overflow-hidden">
      {/* Dynamic Background Luminosity */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="light-orb bg-brand/15 w-[800px] h-[800px] -top-[300px] -right-[200px]" />
        <div className="light-orb bg-brand/10 w-[600px] h-[600px] bottom-[5%] -left-[100px]" />
        <div className="light-orb bg-brand/5 w-[1000px] h-[1000px] top-[20%] left-[10%]" />
      </div>

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
