import React from 'react';
import { motion } from 'motion/react';
import { Compass, ShieldCheck, Minimize2, ArrowUpRight } from 'lucide-react';

interface PhilosophyViewProps {
  onNavigate: (tab: string) => void;
}

export default function PhilosophyView({ onNavigate }: PhilosophyViewProps) {
  const pillars = [
    {
      icon: Compass,
      title: 'GEOMETRY',
      subtitle: 'ALIGNMENT AS STRUCTURE',
      description: 'Skeletal symmetry is not merely aesthetic; it is the fundamental physics of kinetic transmission. By placing joints in their exact geometric axis, we decompress cartilage, stabilize tendons, and allow the body to support weight through pure structural bone alignment.'
    },
    {
      icon: ShieldCheck,
      title: 'STRENGTH',
      subtitle: 'INTEGRATIVE ENDURANCE',
      description: 'We do not build isolated, superficial musculature. Our practices require the full integration of local stabilizers—the deep core transverse abdominis, multifidus, and pelvic floor. This builds a silent, resilient power that serves you in daily life.'
    },
    {
      icon: Minimize2,
      title: 'MINIMALISM',
      subtitle: 'THE NOISELESS RECTILINEAR STATE',
      description: 'In a world of constant sensory overload, we offer strict negative space. We strip away standard fitness distractions—loud soundtracks, neon screens, competitive metrics. Practice at Estrella is an internal audit. Just you, your breathing rhythm, and the solid ground.'
    }
  ];

  return (
    <div className="w-full bg-background">
      {/* Page Title Header */}
      <section className="py-20 md:py-32 border-b border-[#1a1a1a] bg-[#e5e2d9]">
        <div className="px-6 md:px-16 max-w-7xl mx-auto">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Core Philosophy
          </span>
          <h1 className="font-serif text-[44px] md:text-[68px] leading-tight text-[#1a1a1a]">
            THE LOGIC OF FORM.
          </h1>
          <p className="font-sans text-sm md:text-base text-[#5a5a5a] max-w-2xl leading-relaxed mt-6 font-light">
            We reject movement as mere recreation. Movement is physical structure, load distribution, and architectural integrity. We build spaces to hone this discipline under quiet, rigorous guidance.
          </p>
        </div>
      </section>

      {/* The Pillars */}
      <section className="py-20 md:py-32 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16 md:mb-24">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1a1a1a] mb-4">THREE CORE PILLARS</h2>
          <div className="w-16 h-0.5 bg-[#1a1a1a] mx-auto" />
          <p className="font-sans text-xs md:text-sm text-[#5a5a5a] mt-4 uppercase tracking-widest">
            A methodical approach to physical refinement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {pillars.map((pillar, idx) => {
            const colSpan = idx === 2 ? 'md:col-span-12' : 'md:col-span-5';
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, x: idx === 1 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: 'easeOut' }}
                className={`${colSpan} p-8 border border-[#1a1a1a] bg-[#f9f7f2] hover:bg-[#e5e2d9]/25 transition-all group`}
              >
                <div className="space-y-6">
                  <div className="w-12 h-12 bg-[#e5e2d9] text-[#1a1a1a] flex items-center justify-center border border-[#1a1a1a] group-hover:bg-[#1a1a1a] group-hover:text-[#f9f7f2] transition-all duration-300">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-[#5a5a5a] tracking-widest block uppercase">
                      {pillar.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl text-[#1a1a1a] mt-1 mb-3">{pillar.title}</h3>
                    <p className="font-sans text-xs md:text-sm text-[#5a5a5a] leading-relaxed font-light">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Quote Block */}
      <section className="py-20 md:py-32 bg-[#1a1a1a] text-[#f9f7f2]">
        <div className="px-6 md:px-16 max-w-4xl mx-auto text-center space-y-8">
          <span className="font-sans text-[11px] font-semibold tracking-widest text-[#cfcbc0] uppercase">
            FOUNDER MANIFESTO
          </span>
          <p className="font-serif text-2xl md:text-4xl italic leading-relaxed text-[#f9f7f2]">
            "The physical body is the initial, primary architecture we inhabit. To hone its lines, respect its load paths, and balance its structure is to curate deep internal harmony and power."
          </p>
          <div className="space-y-1">
            <h5 className="font-sans text-xs font-bold uppercase tracking-widest">Elara Voss</h5>
            <p className="font-sans text-[10px] text-[#cfcbc0] uppercase tracking-wider">FOUNDER & EXECUTIVE DIRECTOR</p>
          </div>
        </div>
      </section>

      {/* Architectural Image Gallery */}
      <section className="py-20 md:py-32 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-8">
            <h3 className="font-serif text-3xl md:text-4xl text-[#1a1a1a]">SPATIAL PRECISION</h3>
            <p className="font-sans text-sm md:text-base text-[#5a5a5a] leading-relaxed font-light">
              We operate three dedicated studios, each detailed with natural limestone floors, hemlock beams, and skylights modeled around seasonal celestial paths.
            </p>
            <p className="font-sans text-sm md:text-base text-[#5a5a5a] leading-relaxed font-light">
              By limiting class capacities to absolute minimums (8 for Reformer Pilates, 12-15 for Yoga Alignment), we ensure that instructors are never managing a crowd, but instead engineering individual postural alignments.
            </p>
            <div>
              <button
                onClick={() => onNavigate('classes')}
                className="bg-[#1a1a1a] hover:bg-[#2e2e2e] text-[#f9f7f2] px-8 py-4 font-sans text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer inline-flex items-center gap-2 group"
              >
                Schedule a Visit <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-square bg-[#e5e2d9] border border-[#1a1a1a] overflow-hidden">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG6pQRyPyxaw3fQyXiwjkex5eLQFpDxLft308x-lcEm-KY8Fkg2K2GrS8_j6fPq79M2ljxfEm64dj-ZSHZEDTNbW83sUzKi_2agskM1wpMi2xUf4hQLzMDQ5hnp17dmvBMoQxruys_Dlei7DOoeBDIqnU2MeFhGVntnQWhYClNCFtYZ02WfhkPwzPjXWOqapf7VxKdKNfDWnFJb-J2lkKtTpt19uJ7a5tEuwd88cBRrDPpyTS5WgBA0SKt-aWXP5UTCSyZI744gSQ"
                  alt="Pilates carriage springs detail"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="aspect-[3/4] bg-[#e5e2d9] border border-[#1a1a1a] overflow-hidden">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGiudEWx2Tit72jvdDrHXUPTULLBbI64jCpA8tVKmcRppjTV6Y8_a1aafVA47RvuXfuNRAEF1HHgByhgD9pvmBKqq8soKeHn2egpOdKpjEUXAebHqgAwX-fzOyz2jzMdtdwkyxXRg_HDcmyBqt7wd6wL01PMi8iKRRfsoXS8_veac1MhfX9otNfetkOjxjDKflq4MMXG_W7dohm4E-tQ9ntIJieEK3Kn6MeKbzgRJEDMQzI1HM4N2dCrF01n3QWSLTTWPdIiFq8Vg"
                  alt="Estrella main concrete arch"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="space-y-4 pt-12">
              <div className="aspect-[3/4] bg-[#e5e2d9] border border-[#1a1a1a] overflow-hidden">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfvnsX8wRBOkKsgMp67m565xxG0SAwOttJ0OvwhqXGCmHkEJIq8Krcn6E6PZhkwVKCiFjP2hf3Ip9I4TZPKleJkYc9RTh-MnbeaAeIfR4AQOZVFgxbkRM-mVN93a1JykssKboU6Tf3fCc2OlzwpGeIxdvo04Rb20Y5U_aD_HxeEnwsWaKU-XdrXsgz9NpsCGctjUIoAM1-vUOk8sM5kFChtx6OGEkjr4c3iLQdqlmdUTF_FMlLMzqjeUcHagWpuEIR27AQvdzp1LY"
                  alt="Yoga dynamic alignment sequence"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="aspect-square bg-[#e5e2d9] border border-[#1a1a1a] overflow-hidden">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOVfNCikUfmT0UlzCgC-N1s8TZcRsC48GCSC1CwH0-YNWgD7q3VRLZVTHgjkLTdqVgUf31TBzKjY1yb9SKAU7TWYHnySgFJkcZ410k-aDLKRZLejdc8mAdoHKKYzIz1D-P1Br6ZTa68TWc4wfNgvYVoCstslIhZ8qo9sWtJfNSkW7yNRhsMYSMoq1AKkKWwbo_J2lLF6577MqhqZsS4OsxxiUzgu20rl05KA8rjVGyLR91PSk3afqjVM51PySy1oVbYLzB44ycDwE"
                  alt="Hatha alignment bolster"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
