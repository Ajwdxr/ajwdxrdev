"use client";

export default function Contact() {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto" id="contact">
      <div className="bg-primary/5 border border-primary/20 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <h2 className="font-h1 text-h1 mb-6">Get in Touch</h2>
          <p className="text-body-lg text-outline max-w-2xl mx-auto mb-12">
            Currently looking for new challenges and collaborations. Whether you have a question or just want to say hi, my inbox is always open.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <a className="flex items-center gap-3 group" href="mailto:ajwadxara99@gmail.com">
              <div className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-all">
                <span className="material-symbols-outlined text-sm">mail</span>
              </div>
              <span className="font-medium">Email Me</span>
            </a>
            <a className="flex items-center gap-3 group" href="https://github.com/Ajwdxr" target="_blank">
              <div className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center group-hover:bg-on-surface group-hover:text-surface transition-all">
                <span className="material-symbols-outlined text-sm">code</span>
              </div>
              <span className="font-medium">GitHub</span>
            </a>
            <a className="flex items-center gap-3 group" href="https://linkedin.com" target="_blank">
              <div className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                <span className="material-symbols-outlined text-sm">share</span>
              </div>
              <span className="font-medium">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
