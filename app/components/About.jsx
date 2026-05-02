"use client";

export default function About() {
  return (
    <section className="py-20 md:py-24 px-6 md:px-8 bg-surface-container-low" id="about">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="space-y-6">
          <h2 className="font-h2 text-h2 text-primary break-words leading-tight">
            Technical Precision. <br className="sm:hidden" /> Seamless Execution.
          </h2>
          <p className="text-on-surface-variant font-body-lg text-body-lg">
            With a deep foundation in both frontend and backend technologies, I approach every project with an engineering mindset. My goal is to create scalable, maintainable, and efficient digital solutions that solve real-world problems.
          </p>
          <p className="text-outline">
            Currently focused on mastering the Next.js ecosystem and optimizing SQL databases for high-traffic environments. I believe in clean code, rigorous testing, and intentional design.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="p-4 border border-outline-variant rounded-lg bg-surface">
              <span className="text-primary font-bold text-xl block">10+</span>
              <span className="text-sm text-outline">Projects Delivered</span>
            </div>
            <div className="p-4 border border-outline-variant rounded-lg bg-surface">
              <span className="text-primary font-bold text-xl block">5+</span>
              <span className="text-sm text-outline">Technologies Mastered</span>
            </div>
          </div>
        </div>
        <div className="relative mt-8 md:mt-0">
          <div className="absolute -inset-4 bg-primary/10 rounded-xl blur-2xl"></div>
          <div className="relative bg-surface-container-high p-6 md:p-8 border border-outline-variant rounded-xl overflow-x-auto">
            <pre className="font-code text-code text-primary-fixed">
              <code>{`class Developer {
  constructor() {
    this.name = "Ajwad";
    this.focus = ["Web", "Dev"];
    this.status = "Coding...";
  }

  solve(problem) {
    return this.applyLogic(problem)
      .then(sol => this.optimize(sol));
  }
}`}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
