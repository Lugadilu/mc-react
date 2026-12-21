import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { navigation } from '@/data/navigation';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const logo = '/logo-96.webp';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-navy-950/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden">
              <img
                src={logo}
                srcSet="/logo-96.webp 1x, /logo-192.webp 2x"
                width={48}
                height={52}
                alt="Muglocana Technologies"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col leading-tight">
              <span className="text-lg font-bold tracking-wide text-white">
                MUGLOCANA
              </span>

              <span className="text-[10px] font-medium tracking-wide text-slate-300">
                TECHNOLOGIES LIMITED
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <div
                key={item.path}
                className="relative"
                onMouseEnter={() =>
                  item.children && setActiveDropdown(item.label)
                }
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.path}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'text-accent'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}

                  {item.children && <ChevronDown className="h-4 w-4" />}
                </Link>

                {/* Dropdown */}
                {item.children && activeDropdown === item.label && (
                  <div className="absolute left-0 top-full mt-2 w-56 animate-fade-in rounded-xl border border-navy-700 bg-navy-800 p-2 shadow-xl">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block rounded-lg px-4 py-2.5 text-sm text-slate-300 transition-colors hover:bg-navy-700 hover:text-white"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop CTA + Theme Toggle */}
          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />

            <Link
              to="/contact"
              className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-accent-hover"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white lg:hidden"
            type="button"
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-navy-800 bg-navy-950 lg:hidden">
          <div className="container-custom space-y-1 py-4">
            {navigation.map((item) => (
              <div key={item.path}>
                <Link
                  to={item.path}
                  className={`block rounded-lg px-4 py-3 text-sm font-medium ${
                    location.pathname === item.path
                      ? 'bg-navy-800 text-accent'
                      : 'text-slate-300 hover:bg-navy-800 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>

                {item.children && (
                  <div className="ml-4 mt-1 space-y-1 border-l border-navy-800 pl-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block rounded-lg px-4 py-2 text-sm text-slate-400 transition-colors hover:text-white"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Theme Toggle */}
            <div className="flex justify-center pt-4">
              <ThemeToggle />
            </div>

            {/* Mobile CTA */}
            <div className="pt-4">
              <Link
                to="/contact"
                className="block rounded-full bg-accent px-6 py-3 text-center text-sm font-semibold text-navy-900 transition-colors hover:bg-accent-hover"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}



