// import Link from "next/link";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Footer() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);
  return (
    // <footer className="bg-slate-900 text-slate-200 overflow-hidden">
    //   <div className="container mx-auto px-4 md:px-6 py-12">
    //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
    //       <div>
    //         <div className="flex items-center space-x-2 mb-4">
    //           <GraduationCap className="h-8 w-8 text-blue-400" />
    //           <span className="text-xl font-bold text-white">
    //             Excellence Academy
    //           </span>
    //         </div>
    //         <p className="text-slate-400 mb-4">
    //           Empowering students to achieve their dreams through quality
    //           education and guidance.
    //         </p>
    //         <div className="flex space-x-4">
    //           <Link
    //             href="#"
    //             className="text-slate-400 hover:text-white transition-colors"
    //           >
    //             <Facebook className="h-5 w-5" />
    //             <span className="sr-only">Facebook</span>
    //           </Link>
    //           <Link
    //             href="#"
    //             className="text-slate-400 hover:text-white transition-colors"
    //           >
    //             <Twitter className="h-5 w-5" />
    //             <span className="sr-only">Twitter</span>
    //           </Link>
    //           <Link
    //             href="#"
    //             className="text-slate-400 hover:text-white transition-colors"
    //           >
    //             <Instagram className="h-5 w-5" />
    //             <span className="sr-only">Instagram</span>
    //           </Link>
    //           <Link
    //             href="#"
    //             className="text-slate-400 hover:text-white transition-colors"
    //           >
    //             <Youtube className="h-5 w-5" />
    //             <span className="sr-only">YouTube</span>
    //           </Link>
    //         </div>
    //       </div>

    //       <div>
    //         <h3 className="text-lg font-semibold mb-4 text-white">
    //           Quick Links
    //         </h3>
    //         <ul className="space-y-2">
    //           <li>
    //             <Link
    //               href="/"
    //               className="text-slate-400 hover:text-white transition-colors"
    //             >
    //               Home
    //             </Link>
    //           </li>
    //           <li>
    //             <Link
    //               href="/about"
    //               className="text-slate-400 hover:text-white transition-colors"
    //             >
    //               About Us
    //             </Link>
    //           </li>
    //           <li>
    //             <Link
    //               href="/courses"
    //               className="text-slate-400 hover:text-white transition-colors"
    //             >
    //               Courses
    //             </Link>
    //           </li>
    //           <li>
    //             <Link
    //               href="/success-stories"
    //               className="text-slate-400 hover:text-white transition-colors"
    //             >
    //               Success Stories
    //             </Link>
    //           </li>
    //           <li>
    //             <Link
    //               href="/contact"
    //               className="text-slate-400 hover:text-white transition-colors"
    //             >
    //               Contact
    //             </Link>
    //           </li>
    //         </ul>
    //       </div>

    //       <div>
    //         <h3 className="text-lg font-semibold mb-4 text-white">Courses</h3>
    //         <ul className="space-y-2">
    //           <li>
    //             <Link
    //               href="/courses/tnpsc"
    //               className="text-slate-400 hover:text-white transition-colors"
    //             >
    //               TNPSC Exams
    //             </Link>
    //           </li>
    //           <li>
    //             <Link
    //               href="/courses/police"
    //               className="text-slate-400 hover:text-white transition-colors"
    //             >
    //               Police Exams
    //             </Link>
    //           </li>
    //           <li>
    //             <Link
    //               href="/courses/banking"
    //               className="text-slate-400 hover:text-white transition-colors"
    //             >
    //               Banking Exams
    //             </Link>
    //           </li>
    //           <li>
    //             <Link
    //               href="/courses/other"
    //               className="text-slate-400 hover:text-white transition-colors"
    //             >
    //               Other Exams
    //             </Link>
    //           </li>
    //           <li>
    //             <Link
    //               href="/courses/school"
    //               className="text-slate-400 hover:text-white transition-colors"
    //             >
    //               School Tuition
    //             </Link>
    //           </li>
    //         </ul>
    //       </div>

    //       <div>
    //         <h3 className="text-lg font-semibold mb-4 text-white">
    //           Contact Us
    //         </h3>
    //         <ul className="space-y-4">
    //           <li className="flex">
    //             <MapPin className="h-5 w-5 text-blue-400 mr-2 flex-shrink-0" />
    //             <span className="text-slate-400">
    //               123 Education Street, Academic Plaza
    //               <br />
    //               Chennai, Tamil Nadu 600001
    //             </span>
    //           </li>
    //           <li className="flex">
    //             <Phone className="h-5 w-5 text-blue-400 mr-2 flex-shrink-0" />
    //             <span className="text-slate-400">+91 98765 43210</span>
    //           </li>
    //           <li className="flex">
    //             <Mail className="h-5 w-5 text-blue-400 mr-2 flex-shrink-0" />
    //             <span className="text-slate-400">
    //               info@excellenceacademy.com
    //             </span>
    //           </li>
    //         </ul>
    //       </div>
    //     </div>

    //     <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
    //       <p className="text-slate-400 text-sm">
    //         &copy; {new Date().getFullYear()} Excellence Academy. All rights
    //         reserved.
    //       </p>
    //       <div className="flex space-x-4 mt-4 md:mt-0">
    //         <Link
    //           href="/terms"
    //           className="text-slate-400 hover:text-white text-sm transition-colors"
    //         >
    //           Terms & Conditions
    //         </Link>
    //         <Link
    //           href="/privacy"
    //           className="text-slate-400 hover:text-white text-sm transition-colors"
    //         >
    //           Privacy Policy
    //         </Link>
    //       </div>
    //     </div>
    //   </div>
    // </footer>
    <footer className="bg-slate-900 text-slate-200 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Socials - fade-right */}
          <div data-aos="fade-right" data-aos-duration="1000">
            <div className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold text-white">
                Excellence Academy
              </span>
            </div>
            <p className="text-slate-400 mb-4">
              Empowering students to achieve their dreams through quality
              education and guidance.
            </p>
            <div className="flex space-x-4">
              {/* Social Links */}
              <Link
                to="#"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                to="#"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link
                to="#"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                to="#"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Youtube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </Link>
            </div>
          </div>

          {/* Quick Links - fade-up */}
          <div data-aos="fade-up" data-aos-duration="1000">
            <h3 className="text-lg font-semibold mb-4 text-white">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/courses"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  to="/success-stories"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Success Stories
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Courses - fade-down */}
          <div data-aos="fade-down" data-aos-duration="1000">
            <h3 className="text-lg font-semibold mb-4 text-white">Courses</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/courses/tnpsc"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  TNPSC Exams
                </Link>
              </li>
              <li>
                <Link
                  to="/courses/police"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Police Exams
                </Link>
              </li>
              <li>
                <Link
                  to="/courses/banking"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Banking Exams
                </Link>
              </li>
              <li>
                <Link
                  to="/courses/other"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Other Exams
                </Link>
              </li>
              <li>
                <Link
                  to="/courses/school"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  School Tuition
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us - fade-left */}
          <div data-aos="fade-left" data-aos-duration="1000">
            <h3 className="text-lg font-semibold mb-4 text-white">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex">
                <MapPin className="h-5 w-5 text-blue-400 mr-2 flex-shrink-0" />
                <span className="text-slate-400">
                  123 Education Street, Academic Plaza
                  <br />
                  Chennai, Tamil Nadu 600001
                </span>
              </li>
              <li className="flex">
                <Phone className="h-5 w-5 text-blue-400 mr-2 flex-shrink-0" />
                <span className="text-slate-400">+91 98765 43210</span>
              </li>
              <li className="flex">
                <Mail className="h-5 w-5 text-blue-400 mr-2 flex-shrink-0" />
                <span className="text-slate-400">
                  info@excellenceacademy.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom - fade-up */}
        <div
          data-aos="fade-up"
          data-aos-duration="1000"
          className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Excellence Academy. All rights
            reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link
              to="/terms"
              className="text-slate-400 hover:text-white text-sm transition-colors"
            >
              Terms & Conditions
            </Link>
            <Link
              to="/privacy"
              className="text-slate-400 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
