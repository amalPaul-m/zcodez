const Footer = () => {
  return (
    <footer className="relative bottom-20 w-full text-gray-300 text-sm">
      <div className="max-w-7xl mx-auto px-4 py-4
                      flex flex-col items-center gap-3
                      md:flex-row md:justify-between md:gap-0">

        <div className="text-center md:text-left">
          © 2025 zcodez LLP
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
          <li>
            <a href="#" className="hover:text-blue-400 transition">
              Privacy Policy
            </a>
          </li>
          <span className="hidden md:inline">/</span>

          <li>
            <a href="#" className="hover:text-blue-400 transition">
              Terms of Service
            </a>
          </li>
          <span className="hidden md:inline">/</span>

          <li>
            <a href="#" className="hover:text-blue-400 transition">
              Disclosure
            </a>
          </li>
        </ul>

      </div>
    </footer>
  );
};

export default Footer;

