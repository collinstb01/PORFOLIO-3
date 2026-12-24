const Header = () => (
  <header className="flex items-center justify-between py-6">
    <a href="/" className="text-lg font-bold tracking-tight">
      Collins Eguasa
    </a>
    <nav aria-label="Main" className="flex gap-6 text-soft sm:gap-8">
      <a href="#work" className="py-2 hover:text-ink">
        Work
      </a>
      <a href="#experience" className="hidden py-2 hover:text-ink sm:block">
        Experience
      </a>
      <a href="#contact" className="py-2 hover:text-ink">
        Contact
      </a>
    </nav>
  </header>
);

export default Header;
