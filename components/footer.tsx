export function Footer() {
  return (
    <footer className="relative z-10 border-t border-ink/10 mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-end">
          <div>
            <div className="font-display text-4xl md:text-5xl font-medium leading-none">
              Made with
              <br />
              <span className="italic text-accent">intention.</span>
            </div>
          </div>
          <div className="font-mono text-xs uppercase tracking-widest space-y-2 text-muted">
            <div>Courses</div>
            <div>Ebooks</div>
            <div>Templates</div>
            <div>Bundles</div>
          </div>
          <div className="font-mono text-xs uppercase tracking-widest space-y-2 text-muted md:text-right">
            <div>© {new Date().getFullYear()} Ampersand</div>
            <div>Demo store · No real payments</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
