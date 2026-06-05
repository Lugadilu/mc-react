import { Link } from 'react-router-dom';
import { X, Globe, Mail, Phone, MapPin } from 'lucide-react';
import Newsletter from './Newsletter';
import logo from '@/assets/images/mc.png'; 

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-6">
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
            <p className="text-sm leading-relaxed">
              Transforming businesses through innovative technology solutions. 
              Your trusted partner for digital excellence.
            </p>
            <div className="flex gap-4">
              {[X, Globe, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-700 text-gray-300 transition-colors hover:bg-accent hover:text-navy-900"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className="transition-colors hover:text-accent">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-accent">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="transition-colors hover:text-accent">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/team" className="transition-colors hover:text-accent">
                  Team
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition-colors hover:text-accent">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-accent">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-6 text-lg font-semibold text-white">Services</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/services" className="transition-colors hover:text-accent">
                  Cloud Solutions
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-accent">
                  Cyber Security
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-accent">
                  Data Analytics
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-accent">
                  Software Development
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-accent">
                  IT Consulting
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-accent">
                  Network Infrastructure
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-6 text-lg font-semibold text-white">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span>Digital Shopping Mall, Moi avenue<br />Nairobi, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                <span>+254 714 665 512</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-accent" />
                <span>mctechnologies26@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 rounded-2xl bg-gray-700 p-8 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-2 text-2xl font-bold text-white">Subscribe to our newsletter</h3>
              <p className="text-gray-300">Get the latest tech insights and company updates delivered to your inbox.</p>
            </div>
            <Newsletter />
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gray-700 pt-8 text-sm md:flex-row">
          <p>© {new Date().getFullYear()} Muglocana Technologies. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-accent">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-accent">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// import { Link } from 'react-router-dom';
// import { X, Globe, Mail, Phone, MapPin } from 'lucide-react';
// import Newsletter from './Newsletter';
// import logo from '@/assets/images/mc.png'; 

// export default function Footer() {
//   return (
//     <footer className="bg-navy-950 text-slate-400">
//       <div className="container-custom section-padding">
//         <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
//           {/* Brand */}
//           <div className="space-y-6">
//             <Link to="/" className="flex items-center gap-3">
//               <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-white/10">
//                 <img
//                   src={logo}
//                   alt="Muglocana Technologies"
//                   className="h-full w-full object-contain"
//                 />
//               </div>
//               <span className="text-xl font-bold text-white">
//                 Muglocana<span className="text-accent">.</span>
//               </span>
//             </Link>
//             <p className="text-sm leading-relaxed">
//               Transforming businesses through innovative technology solutions. 
//               Your trusted partner for digital excellence.
//             </p>
//             <div className="flex gap-4">
//               {[X, Globe, Globe].map((Icon, i) => (
//                 <a
//                   key={i}
//                   href="#"
//                   className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 text-slate-400 transition-colors hover:bg-accent hover:text-navy-900"
//                 >
//                   <Icon className="h-5 w-5" />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h4 className="mb-6 text-lg font-semibold text-white">Quick Links</h4>
//             <ul className="space-y-3 text-sm">
//               {[
//                 { label: 'About Us', path: '/about' },
//                 { label: 'Services', path: '/services' },
//                 { label: 'Portfolio', path: '/portfolio' },
//                 { label: 'Team', path: '/team' },
//                 { label: 'Careers', path: '/careers' },
//                 { label: 'Contact', path: '/contact' },
//               ].map((link) => (
//                 <li key={link.path}>
//                   <Link to={link.path} className="transition-colors hover:text-accent">
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Services */}
//           <div>
//             <h4 className="mb-6 text-lg font-semibold text-white">Services</h4>
//             <ul className="space-y-3 text-sm">
//               {[
//                 'Cloud Solutions',
//                 'Cyber Security',
//                 'Data Analytics',
//                 'Software Development',
//                 'IT Consulting',
//                 'Network Infrastructure',
//               ].map((service) => (
//                 <li key={service}>
//                   <Link to="/services" className="transition-colors hover:text-accent">
//                     {service}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h4 className="mb-6 text-lg font-semibold text-white">Contact</h4>
//             <ul className="space-y-4 text-sm">
//               <li className="flex items-start gap-3">
//                 <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
//                 <span>Digital Shopping Mall, Moi avenue<br />Nairobi, Kenya</span>
//               </li>
//               <li className="flex items-center gap-3">
//                 <Phone className="h-5 w-5 shrink-0 text-accent" />
//                 <span>+254 714 665 512</span>
//               </li>
//               <li className="flex items-center gap-3">
//                 <Mail className="h-5 w-5 shrink-0 text-accent" />
//                 <span>mctechnologies26@gmail.com</span>
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* Newsletter */}
//         <div className="mt-16 rounded-2xl bg-navy-900 p-8 lg:p-12">
//           <div className="grid items-center gap-8 lg:grid-cols-2">
//             <div>
//               <h3 className="mb-2 text-2xl font-bold text-white">Subscribe to our newsletter</h3>
//               <p className="text-slate-400">Get the latest tech insights and company updates delivered to your inbox.</p>
//             </div>
//             <Newsletter />
//           </div>
//         </div>

//         {/* Bottom */}
//         <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-8 text-sm md:flex-row">
//           <p>© {new Date().getFullYear()} Muglocana Technologies. All rights reserved.</p>
//           <div className="flex gap-6">
//             <Link to="/" className="hover:text-white">Privacy Policy</Link>
//             <Link to="/" className="hover:text-white">Terms of Service</Link>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }


