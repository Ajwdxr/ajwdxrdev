"use client";

export default function Skills() {
  return (
    <section className="py-24 px-8 bg-surface-container-lowest" id="skills">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-h1 text-h1 mb-16 text-center">Technical Arsenal</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Frontend */}
          <div className="p-8 border border-outline-variant rounded-2xl bg-surface hover:bg-surface-container transition-all">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary">
              <span className="material-symbols-outlined">web</span>
            </div>
            <h3 className="font-h3 text-h3 mb-6">Frontend</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> React</li>
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Next.js</li>
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Tailwind CSS</li>
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> TypeScript</li>
            </ul>
          </div>
          {/* Backend */}
          <div className="p-8 border border-outline-variant rounded-2xl bg-surface hover:bg-surface-container transition-all">
            <div className="w-12 h-12 bg-tertiary/10 rounded-lg flex items-center justify-center mb-6 text-tertiary">
              <span className="material-symbols-outlined">database</span>
            </div>
            <h3 className="font-h3 text-h3 mb-6">Backend</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Node.js</li>
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> MySQL / PostgreSQL</li>
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> PHP</li>
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> RESTful APIs</li>
            </ul>
          </div>
          {/* Tools */}
          <div className="p-8 border border-outline-variant rounded-2xl bg-surface hover:bg-surface-container transition-all">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 text-secondary">
              <span className="material-symbols-outlined">build</span>
            </div>
            <h3 className="font-h3 text-h3 mb-6">Tools</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Git / GitHub</li>
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Vercel</li>
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Docker</li>
              <li className="flex items-center gap-3 text-on-surface-variant"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Postman</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
