export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full py-12 border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-lg font-bold text-on-surface font-['Space_Grotesk']">Ajwad.dev</div>
        <p className="font-['Space_Grotesk'] text-sm text-outline">© 2026 Mohamad Ajwad. Built with precision.</p>
        <div className="flex gap-6">
          <a className="text-outline hover:text-primary underline-offset-4 hover:underline transition-all duration-300 ease-in-out font-['Space_Grotesk'] text-sm" href="#">GitHub</a>
          <a className="text-outline hover:text-primary underline-offset-4 hover:underline transition-all duration-300 ease-in-out font-['Space_Grotesk'] text-sm" href="#">LinkedIn</a>
          <a className="text-outline hover:text-primary underline-offset-4 hover:underline transition-all duration-300 ease-in-out font-['Space_Grotesk'] text-sm" href="#">Twitter</a>
        </div>
      </div>
    </footer>
  );
}
