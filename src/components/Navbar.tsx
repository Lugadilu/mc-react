import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { navigation } from '@/data/navigation';
//import logo from '@/assets/images/mc.png';
import logo from '../assets/images/mc.png';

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
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-white/10">
              <img
                src={logo}
                alt="Muglocana Technologies"
                className="h-full w-full object-contain"
              />
            </div>
            <span className="text-xl font-bold text-white">
              Muglocana<span className="text-accent">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <div
                key={item.path}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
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
                  <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-navy-700 bg-navy-800 p-2 shadow-xl animate-fade-in">
                    {item.children.map((child: { label: string; path: string }) => (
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

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-accent-hover"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="text-white lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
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
                    {item.children.map((child: { label: string; path: string }) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block rounded-lg px-4 py-2 text-sm text-slate-400 hover:text-white"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Link
                to="/contact"
                className="block rounded-full bg-accent px-6 py-3 text-center text-sm font-semibold text-navy-900"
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


// import { useState, useEffect } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import { navigation } from '@/data/navigation';

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//   const location = useLocation();

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   useEffect(() => {
//     setIsOpen(false);
//     setActiveDropdown(null);
//   }, [location]);

//   return (
//     <nav
//       className={`fixed top-0 z-50 w-full transition-all duration-300 ${
//         scrolled
//           ? 'bg-navy-950/95 backdrop-blur-md shadow-lg'
//           : 'bg-transparent'
//       }`}
//     >
//       <div className="container-custom">
//         <div className="flex h-20 items-center justify-between">
//           {/* Logo */}
//           <Link to="/" className="flex items-center gap-2">
//             <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
//               <span className="text-lg font-bold text-navy-900">I</span>
//             </div>
//             <span className="text-xl font-bold text-white">
//               Itsulu<span className="text-accent">.</span>
//             </span>
//           </Link>

//           {/* Desktop Nav */}
//           <div className="hidden items-center gap-8 lg:flex">
//             {navigation.map((item) => (
//               <div
//                 key={item.path}
//                 className="relative"
//                 onMouseEnter={() => item.children && setActiveDropdown(item.label)}
//                 onMouseLeave={() => setActiveDropdown(null)}
//               >
//                 <Link
//                   to={item.path}
//                   className={`flex items-center gap-1 text-sm font-medium transition-colors ${
//                     location.pathname === item.path
//                       ? 'text-accent'
//                       : 'text-slate-300 hover:text-white'
//                   }`}
//                 >
//                   {item.label}
//                   {item.children && <ChevronDown className="h-4 w-4" />}
//                 </Link>

//                 {/* Dropdown */}
//                 {item.children && activeDropdown === item.label && (
//                   <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-navy-700 bg-navy-800 p-2 shadow-xl animate-fade-in">
//                     {item.children.map((child) => (
//                       <Link
//                         key={child.path}
//                         to={child.path}
//                         className="block rounded-lg px-4 py-2.5 text-sm text-slate-300 transition-colors hover:bg-navy-700 hover:text-white"
//                       >
//                         {child.label}
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* CTA Button */}
//           <div className="hidden lg:block">
//             <Link
//               to="/contact"
//               className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-accent-hover"
//             >
//               Get Started
//             </Link>
//           </div>

//           {/* Mobile Toggle */}
//           <button
//             className="text-white lg:hidden"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="border-t border-navy-800 bg-navy-950 lg:hidden">
//           <div className="container-custom space-y-1 py-4">
//             {navigation.map((item) => (
//               <div key={item.path}>
//                 <Link
//                   to={item.path}
//                   className={`block rounded-lg px-4 py-3 text-sm font-medium ${
//                     location.pathname === item.path
//                       ? 'bg-navy-800 text-accent'
//                       : 'text-slate-300 hover:bg-navy-800 hover:text-white'
//                   }`}
//                 >
//                   {item.label}
//                 </Link>
//                 {item.children && (
//                   <div className="ml-4 mt-1 space-y-1 border-l border-navy-800 pl-4">
//                     {item.children.map((child) => (
//                       <Link
//                         key={child.path}
//                         to={child.path}
//                         className="block rounded-lg px-4 py-2 text-sm text-slate-400 hover:text-white"
//                       >
//                         {child.label}
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}
//             <div className="pt-4">
//               <Link
//                 to="/contact"
//                 className="block rounded-full bg-accent px-6 py-3 text-center text-sm font-semibold text-navy-900"
//               >
//                 Get Started
//               </Link>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }