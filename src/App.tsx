/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Footer from './components/Footer';
import FloatingChat from './components/FloatingChat';

export default function App() {
  return (
    <div className="min-h-screen bg-surface-base selection:bg-brand-navy selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Services />
      </main>
      <Footer />
      <FloatingChat />
    </div>
  );
}
