/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Footer() {
  return (
    <footer className="bg-surface-base border-t border-zinc-200 py-16 px-8">
      <div className="max-w-(--spacing-container-max) mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-navy rounded-lg flex items-center justify-center text-white font-black text-xs">RD</div>
          <span className="text-lg font-bold text-brand-navy tracking-tight lowercase">RegalDecor.</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
          <a href="#" className="hover:text-brand-navy transition-colors">Portfolio</a>
          <a href="#" className="hover:text-brand-navy transition-colors">Packages</a>
          <a href="#" className="hover:text-brand-navy transition-colors">Sustainability</a>
          <a href="#" className="hover:text-brand-navy transition-colors">Legal</a>
        </div>
        
        <div className="text-[9px] text-zinc-400 text-center md:text-right uppercase tracking-[0.2em] font-medium leading-loose">
          © 2026 RegalDecor OS. <br /> Curated with Nexus Standards.
        </div>
      </div>
    </footer>
  );
}
