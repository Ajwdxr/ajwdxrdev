"use client";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-24 md:pt-16 px-6 md:px-8 max-w-7xl mx-auto" id="hero">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center w-full">
        <div className="md:col-span-8">
          <p className="text-primary font-label-md text-label-md mb-4 uppercase">Available for new opportunities</p>
          <h1 className="font-display text-display mb-6 break-words">Mohamad Ajwad</h1>
          <h2 className="font-h2 text-h2 text-on-surface-variant mb-8 leading-tight">
            Web Developer + <span className="text-primary">Software Programmer</span>
          </h2>
          <p className="font-body-lg text-body-lg text-outline max-w-2xl mb-10">
            I specialize in building high-performance, modern web applications and robust software systems that bridge the gap between complex engineering and intuitive user experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a className="bg-primary text-on-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary-container transition-all text-center" href="#projects">
              View My Work
            </a>
            <a className="border border-outline text-on-surface px-8 py-3 rounded-lg font-semibold hover:border-on-surface transition-all text-center" href="#contact">
              Get In Touch
            </a>
          </div>
        </div>
        <div className="md:col-span-4 block">
          <div className="aspect-square bg-surface-container rounded-2xl border border-outline-variant overflow-hidden max-w-sm mx-auto md:max-w-none">
            <img 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
              alt="Code on screen"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEXUBUkhZpXMnY87aF48ByMf2Qt_ETVEljarwSy8lWo7tMoZ-5vwJhdRUK9lUwq-fge18Z22mSFYOz1k4ohtRVf5wSdiXXq-o0FreToHF1BOHynL3YABATqtBAQa4YJRe_B14II_XIOPFxRycLOoHaoAtAwFm3B_340dG4_3awDlZMZIO8YsO1ra9pNpNC7RY6AWlPd75JnN34lMlMDoY0xDGea87a19lrJQZcy-hNtCcMQ0-9AubWDlkC5FUhsnULXpAUyyXUZwJK"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
