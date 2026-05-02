"use client";

export default function Projects() {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto" id="projects">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="font-h1 text-h1 mb-4">Featured Projects</h2>
          <p className="text-outline max-w-xl">A selection of my recent work in web and software engineering, highlighting architectural decisions and tech stacks.</p>
        </div>
        <a className="text-primary hover:underline underline-offset-8 transition-all" href="#">View all repositories →</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Project 1 */}
        <div className="project-card group bg-surface-container border border-outline-variant rounded-xl overflow-hidden transition-all duration-300">
          <div className="h-64 bg-slate-900 overflow-hidden">
            <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" alt="Venue Booking System" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPFnUCtD3FVRhZUdZQlcri9-UoQuc5Qt622AoVHIeEw7ruek-qoRwHTphpqoO_lyaaz_U5ClynIrJNR4dWNGAknVg5sICfBV3nFDbgbWIZSNjgvw8lTqxj9GirW9fFxSLS6nVNxKBIDNSb2KqIgnjz-1MUIZxgmccGeN7GM5WnCEfCxBtVf36XmDajGq3BB3CyaFD9oSWGDVb8tdipRkj1_iw9IrN4U4DtM9OoRkD3k3aCOhl-y01_u-U2IsZxrRW_yIZJTR9gxXBY"/>
          </div>
          <div className="p-8">
            <div className="flex gap-2 mb-4">
              <span className="px-3 py-1 bg-surface-container-highest text-outline text-xs rounded-full border border-outline-variant">Next.js</span>
              <span className="px-3 py-1 bg-surface-container-highest text-outline text-xs rounded-full border border-outline-variant">MySQL</span>
            </div>
            <h3 className="font-h3 text-h3 mb-2">Venue Booking System</h3>
            <p className="text-outline mb-6">A full-stack application featuring real-time availability, secure payments, and an administrative dashboard for venue management.</p>
            <a className="inline-flex items-center text-primary font-semibold gap-2 group/link" href="#">
              Case Study <span className="material-symbols-outlined transition-transform group-hover/link:translate-x-1">arrow_forward</span>
            </a>
          </div>
        </div>
        {/* Project 2 */}
        <div className="project-card group bg-surface-container border border-outline-variant rounded-xl overflow-hidden transition-all duration-300">
          <div className="h-64 bg-slate-900 overflow-hidden">
            <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" alt="TCMS Module" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBA_ARfCdbqOnXYDTwYe2fGtwQSV4-5B5wiF_5OJMEkKIsR_xFW3hqOkMaDjhz0PG1PzaDiGaXR2WK8nkjv0CMjM-5MSL__NvArhKTTnYd6Lz82H7ejI8uYSQcVAlwmcOxdBEcQCo1hUS-cC1RuPl-sp8PEVW_-jcennE6vJJ9YTy2mJ0QhJkYloLlxCNVpKTgvNTwr60kLwosj07Nzr-NnLtlTJqKjerDGnERn7ARDrsDrAkA4MWfsjTn3SEXCgR0Bt8TNDWfsGvxG"/>
          </div>
          <div className="p-8">
            <div className="flex gap-2 mb-4">
              <span className="px-3 py-1 bg-surface-container-highest text-outline text-xs rounded-full border border-outline-variant">PHP</span>
              <span className="px-3 py-1 bg-surface-container-highest text-outline text-xs rounded-full border border-outline-variant">SQL</span>
            </div>
            <h3 className="font-h3 text-h3 mb-2">TCMS Module</h3>
            <p className="text-outline mb-6">A robust backend module designed for transport management, optimizing route planning and asset tracking for logistics.</p>
            <a className="inline-flex items-center text-primary font-semibold gap-2 group/link" href="#">
              Case Study <span className="material-symbols-outlined transition-transform group-hover/link:translate-x-1">arrow_forward</span>
            </a>
          </div>
        </div>
        {/* Project 3 */}
        <div className="project-card group bg-surface-container border border-outline-variant rounded-xl overflow-hidden transition-all duration-300">
          <div className="p-8">
            <div className="flex gap-2 mb-4">
              <span className="px-3 py-1 bg-surface-container-highest text-outline text-xs rounded-full border border-outline-variant">Node.js</span>
              <span className="px-3 py-1 bg-surface-container-highest text-outline text-xs rounded-full border border-outline-variant">Docker</span>
            </div>
            <h3 className="font-h3 text-h3 mb-2">Task Management API</h3>
            <p className="text-outline mb-6">A RESTful API optimized for high concurrency, featuring JWT authentication and automated documentation with Swagger.</p>
            <div className="flex gap-4">
              <a className="text-on-surface hover:text-primary transition-colors" href="#">
                <span className="material-symbols-outlined">link</span>
              </a>
              <a className="text-on-surface hover:text-primary transition-colors" href="#">
                <span className="material-symbols-outlined">code</span>
              </a>
            </div>
          </div>
        </div>
        {/* Project 4 */}
        <div className="project-card group bg-surface-container border border-outline-variant rounded-xl overflow-hidden transition-all duration-300">
          <div className="p-8">
            <div className="flex gap-2 mb-4">
              <span className="px-3 py-1 bg-surface-container-highest text-outline text-xs rounded-full border border-outline-variant">React</span>
              <span className="px-3 py-1 bg-surface-container-highest text-outline text-xs rounded-full border border-outline-variant">Tailwind</span>
            </div>
            <h3 className="font-h3 text-h3 mb-2">E-commerce Frontend</h3>
            <p className="text-outline mb-6">A high-performance storefront with focus on Core Web Vitals, featuring a custom cart system and complex filter logic.</p>
            <div className="flex gap-4">
              <a className="text-on-surface hover:text-primary transition-colors" href="#">
                <span className="material-symbols-outlined">link</span>
              </a>
              <a className="text-on-surface hover:text-primary transition-colors" href="#">
                <span className="material-symbols-outlined">code</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
