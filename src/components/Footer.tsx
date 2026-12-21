import { Link } from 'react-router-dom';
import { X, Globe, Mail, Phone, MapPin } from 'lucide-react';
import Newsletter from './Newsletter';

const logo = '/logo-96.webp';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              {/* Logo Image */}
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden">
                <img
                  src={logo}
                  srcSet="/logo-96.webp 1x, /logo-192.webp 2x"
                  width={48}
                  height={52}
                  loading="lazy"
                  alt="Muglocana Technologies"
                  className="h-full w-full object-contain"
                />
              </div>
              
              {/* Text Section - Same as Navbar */}
              <div className="flex flex-col leading-tight">
                <span className="text-base font-bold text-white tracking-wide">
                  MUGLOCANA
                </span>
                <span className="text-[9px] font-medium text-slate-300 tracking-wide">
                  TECHNOLOGIES LIMITED
                </span>
              </div>
            </Link>
            
            <p className="text-sm leading-relaxed">
              Transforming businesses through innovative technology solutions. 
              Your trusted partner for digital excellence.
            </p>
            
            {/* Social Icons - Using only X and Globe */}
            <div className="flex gap-4">
              {[X, Globe, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-700 text-gray-300 transition-colors hover:bg-accent hover:text-navy-900"
                  aria-label={i === 0 ? "Twitter" : "Social Media"}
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
                <span>Taj Towers, Upperhill Road<br />Nairobi, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                <span>+254 714 665 512</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-accent" />
                <span>info@muglocana.co.ke</span>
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
//     <footer className="bg-gray-800 text-gray-300">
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
//                   className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-700 text-gray-300 transition-colors hover:bg-accent hover:text-navy-900"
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
//               <li>
//                 <Link to="/about" className="transition-colors hover:text-accent">
//                   About Us
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/services" className="transition-colors hover:text-accent">
//                   Services
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/portfolio" className="transition-colors hover:text-accent">
//                   Portfolio
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/team" className="transition-colors hover:text-accent">
//                   Team
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/blog" className="transition-colors hover:text-accent">
//                   Blog
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/contact" className="transition-colors hover:text-accent">
//                   Contact
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Services */}
//           <div>
//             <h4 className="mb-6 text-lg font-semibold text-white">Services</h4>
//             <ul className="space-y-3 text-sm">
//               <li>
//                 <Link to="/services" className="transition-colors hover:text-accent">
//                   Cloud Solutions
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/services" className="transition-colors hover:text-accent">
//                   Cyber Security
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/services" className="transition-colors hover:text-accent">
//                   Data Analytics
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/services" className="transition-colors hover:text-accent">
//                   Software Development
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/services" className="transition-colors hover:text-accent">
//                   IT Consulting
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/services" className="transition-colors hover:text-accent">
//                   Network Infrastructure
//                 </Link>
//               </li>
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
//         <div className="mt-16 rounded-2xl bg-gray-700 p-8 lg:p-12">
//           <div className="grid items-center gap-8 lg:grid-cols-2">
//             <div>
//               <h3 className="mb-2 text-2xl font-bold text-white">Subscribe to our newsletter</h3>
//               <p className="text-gray-300">Get the latest tech insights and company updates delivered to your inbox.</p>
//             </div>
//             <Newsletter />
//           </div>
//         </div>

//         {/* Bottom */}
//         <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gray-700 pt-8 text-sm md:flex-row">
//           <p>© {new Date().getFullYear()} Muglocana Technologies. All rights reserved.</p>
//           <div className="flex gap-6">
//             <Link to="/privacy" className="transition-colors hover:text-accent">
//               Privacy Policy
//             </Link>
//             <Link to="/terms" className="transition-colors hover:text-accent">
//               Terms of Service
//             </Link>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

