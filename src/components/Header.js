// import { useState, useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { Menu, X, ChevronDown, GraduationCap } from "lucide-react";
// import "bootstrap/dist/css/bootstrap.min.css";

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [showMobileDropdown, setShowMobileDropdown] = useState(false);
//   const [showDesktopDropdown, setShowDesktopDropdown] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const navLinkClass =
//     "text-base font-medium hover:text-blue-600 transition-colors";

//   return (
//     <header
//       className={`sticky top-0 z-50 w-full transition-all duration-200 ${
//         isScrolled ? "bg-white shadow-md" : "bg-white/80 backdrop-blur-sm"
//       }`}
//     >
//       <div className="container mx-auto px-4 md:px-6">
//         <div className="flex h-16 items-center justify-between">
//           <Link to="/" className="flex items-center space-x-2">
//             <GraduationCap className="h-8 w-8 text-blue-600" />
//             <span className="text-xl font-extrabold bg-gradient-to-r from-blue-700 to-purple-600 bg-clip-text text-transparent drop-shadow">
//               Excellence Academy
//             </span>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center space-x-6">
//             <Link to="/" className={navLinkClass}>
//               Home
//             </Link>
//             <Link to="/about" className={navLinkClass}>
//               About Us
//             </Link>

//             {/* Clickable Dropdown */}
//             <div className="relative">
//               <button
//                 className={`${navLinkClass} flex items-center gap-1 focus:outline-none`}
//                 onClick={() => setShowDesktopDropdown(!showDesktopDropdown)}
//               >
//                 Courses <ChevronDown className="h-4 w-4" />
//               </button>
//               {showDesktopDropdown && (
//                 <div className="absolute top-full left-0 bg-white border mt-2 w-48 shadow-md rounded-lg z-50">
//                   {["tnpsc", "police", "banking", "other", "school"].map(
//                     (tab) => (
//                       <Link
//                         key={tab}
//                         to={`/courses/${tab}`}
//                         onClick={() => setShowDesktopDropdown(false)}
//                         className="block px-4 py-2 text-sm hover:bg-blue-50"
//                       >
//                         {tab.charAt(0).toUpperCase() + tab.slice(1)} Exams
//                       </Link>
//                     )
//                   )}
//                 </div>
//               )}
//             </div>

//             <Link to="/success-stories" className={navLinkClass}>
//               Success Stories
//             </Link>
//             <Link to="/contact" className={navLinkClass}>
//               Contact
//             </Link>
//           </nav>

//           {/* Buttons */}
//           {/* <div className="hidden md:flex items-center space-x-3">
//             <button className="px-4 py-1.5 text-sm font-semibold rounded-full border border-blue-700 text-blue-700 hover:bg-blue-50 transition-all duration-200">
//               Login
//             </button>
//             <button className="px-4 py-1.5 text-sm font-semibold rounded-full bg-gradient-to-r from-blue-700 to-purple-600 text-white hover:from-blue-800 hover:to-purple-700 transition-all duration-200">
//               Enroll Now
//             </button>
//           </div> */}

//           <div className="hidden md:flex items-center space-x-3">
//             <button className="px-4 py-1.5 text-sm font-semibold rounded-md border border-blue-700 text-blue-700 hover:bg-blue-50 transition-all duration-200">
//               Login
//             </button>
//             <button className="px-4 py-1.5 text-sm font-semibold rounded-md bg-gradient-to-r from-blue-700 to-purple-600 text-white hover:from-blue-800 hover:to-purple-700 transition-all duration-200">
//               Enroll Now
//             </button>
//           </div>

//           {/* Mobile Toggle */}
//           <button
//             className="md:hidden"
//             onClick={() => setIsOpen(!isOpen)}
//             aria-label="Toggle Menu"
//           >
//             {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <div className="md:hidden bg-white border-t">
//           <div className="container mx-auto px-4 py-4 space-y-4">
//             <Link
//               to="/"
//               onClick={() => setIsOpen(false)}
//               className="block text-base font-medium hover:text-blue-600"
//             >
//               Home
//             </Link>
//             <Link
//               to="/about"
//               onClick={() => setIsOpen(false)}
//               className="block text-base font-medium hover:text-blue-600"
//             >
//               About Us
//             </Link>

//             {/* Mobile Courses Dropdown Toggle */}
//             <div>
//               <button
//                 className="block text-base font-medium flex items-center justify-between w-full"
//                 onClick={() => setShowMobileDropdown(!showMobileDropdown)}
//               >
//                 Courses <ChevronDown className="h-4 w-4" />
//               </button>
//               {showMobileDropdown && (
//                 <div className="pl-4 pt-2 space-y-1">
//                   {["tnpsc", "police", "banking", "other", "school"].map(
//                     (tab) => (
//                       <Link
//                         key={tab}
//                         to={`/courses/${tab}`}
//                         onClick={() => {
//                           setIsOpen(false);
//                           setShowMobileDropdown(false);
//                         }}
//                         className="block text-sm hover:text-blue-600"
//                       >
//                         {tab.charAt(0).toUpperCase() + tab.slice(1)} Exams
//                       </Link>
//                     )
//                   )}
//                 </div>
//               )}
//             </div>

//             <Link
//               to="/success-stories"
//               onClick={() => setIsOpen(false)}
//               className="block text-base font-medium hover:text-blue-600"
//             >
//               Success Stories
//             </Link>
//             <Link
//               to="/contact"
//               onClick={() => setIsOpen(false)}
//               className="block text-base font-medium hover:text-blue-600"
//             >
//               Contact
//             </Link>

//             {/* <div className="pt-2 flex flex-col space-y-2">
//               <button className="px-4 py-1.5 text-sm font-semibold rounded-full border border-blue-700 text-blue-700 hover:bg-blue-50 transition-all duration-200">
//                 Login
//               </button>
//               <button className="px-4 py-1.5 text-sm font-semibold rounded-full bg-gradient-to-r from-blue-700 to-purple-600 text-white hover:from-blue-800 hover:to-purple-700 transition-all duration-200">
//                 Enroll Now
//               </button>
//             </div> */}
//             <div className="pt-2 flex flex-col space-y-2">
//               <button className="px-4 py-1.5 text-sm font-semibold rounded-md border border-blue-700 text-blue-700 hover:bg-blue-50 transition-all duration-200">
//                 Login
//               </button>
//               <button className="px-4 py-1.5 text-sm font-semibold rounded-md bg-gradient-to-r from-blue-700 to-purple-600 text-white hover:from-blue-800 hover:to-purple-700 transition-all duration-200">
//                 Enroll Now
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }

// import React, { useState } from "react";
// import { Navbar, Nav, NavDropdown, Button, Container } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import { Menu, X, ChevronDown, GraduationCap } from "lucide-react";
// import "./Header.css";

// const Header = () => {
//   const [expanded, setExpanded] = useState(false);
//   const [showDropdown, setShowDropdown] = useState(false);

//   const handleToggle = () => setExpanded(!expanded);
//   const closeMenu = () => setExpanded(false);

//   return (
//     <Navbar
//       expand="lg"
//       expanded={expanded}
//       className="bg-black text-white py-3"
//       variant="dark"
//     >
//       <Container>
//         {/* Logo */}
//         <Navbar.Brand as={Link} to="/" className="fw-bold gradient-text me-5">
//           Excellence Academy
//         </Navbar.Brand>

//         {/* Mobile Toggle Button */}
//         <Navbar.Toggle
//           aria-controls="navbar-nav"
//           onClick={handleToggle}
//           children={expanded ? <X color="white" /> : <Menu color="white" />}
//         />

//         {/* Navigation Links */}
//         <Navbar.Collapse id="navbar-nav">
//           <Nav className="mx-auto text-center">
//             <Nav.Link as={Link} to="/" onClick={closeMenu}>
//               Home
//             </Nav.Link>
//             <Nav.Link as={Link} to="/about" onClick={closeMenu}>
//               About Us
//             </Nav.Link>

//             {/* <NavDropdown
//               title={
//                 <span className="d-flex align-items-center custom-dropdown-title">
//                   Courses <ChevronDown size={16} className="ms-1" />
//                 </span>
//               }
//               id="courses-dropdown"
//               show={showDropdown}
//               onMouseEnter={() =>
//                 window.innerWidth >= 992 && setShowDropdown(true)
//               }
//               onMouseLeave={() =>
//                 window.innerWidth >= 992 && setShowDropdown(false)
//               }
//               onClick={() =>
//                 window.innerWidth < 992 && setShowDropdown(!showDropdown)
//               }
//             >
//               <NavDropdown.Item
//                 as={Link}
//                 to="/courses/tnpsc"
//                 onClick={closeMenu}
//               >
//                 TNPSC Exams
//               </NavDropdown.Item>
//               <NavDropdown.Item
//                 as={Link}
//                 to="/courses/police"
//                 onClick={closeMenu}
//               >
//                 Police Exams
//               </NavDropdown.Item>
//               <NavDropdown.Item
//                 as={Link}
//                 to="/courses/banking"
//                 onClick={closeMenu}
//               >
//                 Banking Exams
//               </NavDropdown.Item>
//               <NavDropdown.Item
//                 as={Link}
//                 to="/courses/others"
//                 onClick={closeMenu}
//               >
//                 Other Exams
//               </NavDropdown.Item>
//               <NavDropdown.Item
//                 as={Link}
//                 to="/courses/school"
//                 onClick={closeMenu}
//               >
//                 School Exams
//               </NavDropdown.Item>
//             </NavDropdown> */}
//             <NavDropdown
//               title={
//                 <span className="d-flex align-items-center custom-dropdown-title">
//                   Courses <ChevronDown size={16} className="ms-1" />
//                 </span>
//               }
//               id="courses-dropdown"
//               className="mt-2 mt-lg-0"
//               show={showDropdown}
//               onMouseEnter={() =>
//                 window.innerWidth >= 992 && setShowDropdown(true)
//               }
//               onMouseLeave={() =>
//                 window.innerWidth >= 992 && setShowDropdown(false)
//               }
//               onClick={() =>
//                 window.innerWidth < 992 && setShowDropdown(!showDropdown)
//               }
//             >
//               <NavDropdown.Item
//                 as={Link}
//                 to="/courses/tnpsc"
//                 onClick={closeMenu}
//               >
//                 TNPSC Exams
//               </NavDropdown.Item>
//               <NavDropdown.Item
//                 as={Link}
//                 to="/courses/police"
//                 onClick={closeMenu}
//               >
//                 Police Exams
//               </NavDropdown.Item>
//               <NavDropdown.Item
//                 as={Link}
//                 to="/courses/banking"
//                 onClick={closeMenu}
//               >
//                 Banking Exams
//               </NavDropdown.Item>
//               <NavDropdown.Item
//                 as={Link}
//                 to="/courses/others"
//                 onClick={closeMenu}
//               >
//                 Other Exams
//               </NavDropdown.Item>
//               <NavDropdown.Item
//                 as={Link}
//                 to="/courses/school"
//                 onClick={closeMenu}
//               >
//                 School Exams
//               </NavDropdown.Item>
//             </NavDropdown>

//             <Nav.Link as={Link} to="/success-stories" onClick={closeMenu}>
//               Success Stories
//             </Nav.Link>
//             <Nav.Link as={Link} to="/contact" onClick={closeMenu}>
//               Contact
//             </Nav.Link>
//           </Nav>

//           {/* Enroll Button */}
//           {/* <div lassName="text-center text-lg-end w-100 mt-3 mt-lg-0">
//             <Button
//               as={Link}
//               to="/enroll"
//               variant="outline-light"
//               className="ms-lg-3 "
//               onClick={closeMenu}
//             >
//               Enroll Now
//             </Button>
//           </div> */}

//           <div className="text-center text-lg-end  mt-3 ">
//             <Button
//               as={Link}
//               to="/enroll"
//               variant="outline-light"
//               className="ms-lg-3"
//               onClick={closeMenu}
//             >
//               Enroll Now
//             </Button>
//           </div>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// };

// export default Header;

//correct
import React, { useState, useEffect } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import "./Header.css";

const Header = () => {
  const [expanded, setExpanded] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleDropdownClick = () => {
    if (isMobile) setShowDropdown(!showDropdown);
  };

  const closeMenus = () => {
    setExpanded(false);
    setShowDropdown(false);
  };

  return (
    <Navbar
      expand="lg"
      bg="black"
      variant="dark"
      expanded={expanded}
      className="py-3 sticky-top"
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          className="gradient-text fw-bold fs-4 text-white"
        >
          Excellence Academy
        </Navbar.Brand>

        <Navbar.Toggle onClick={() => setExpanded((prev) => !prev)}>
          {expanded ? <X color="white" /> : <Menu color="white" />}
        </Navbar.Toggle>

        <Navbar.Collapse>
          <Nav className="mx-auto text-center">
            <Nav.Link
              as={Link}
              to="/"
              className="nav-link-custom"
              onClick={closeMenus}
            >
              Home
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/about"
              className="nav-link-custom"
              onClick={closeMenus}
            >
              About Us
            </Nav.Link>

            {/* <div
              className={`nav-item dropdown ${
                isMobile ? "click-dropdown" : "hover-dropdown"
              }`}
              onClick={isMobile ? handleDropdownClick : undefined}
              onMouseEnter={!isMobile ? () => setShowDropdown(true) : undefined}
              onMouseLeave={
                !isMobile ? () => setShowDropdown(false) : undefined
              }
            >
              <span className="nav-link  d-flex align-items-center justify-content-center text-white nav-link-custom">
                Courses <ChevronDown size={16} className="ms-1" />
              </span>

              {showDropdown && (
                <div className="dropdown-menu show custom-dropdown bg-black text-white">
                  <Link
                    className="dropdown-item text-white"
                    to="/courses/tnpsc"
                    onClick={closeMenus}
                  >
                    TNPSC Exams
                  </Link>
                  <Link
                    className="dropdown-item text-white"
                    to="/courses/police"
                    onClick={closeMenus}
                  >
                    Police Exams
                  </Link>
                  <Link
                    className="dropdown-item text-white"
                    to="/courses/banking"
                    onClick={closeMenus}
                  >
                    Banking Exams
                  </Link>
                  <Link
                    className="dropdown-item text-white"
                    to="/courses/other"
                    onClick={closeMenus}
                  >
                    Others Exams
                  </Link>
                  <Link
                    className="dropdown-item text-white"
                    to="/courses/school"
                    onClick={closeMenus}
                  >
                    School Exams
                  </Link>
                </div>
              )}
            </div> */}

            <div
              className={`nav-item dropdown ${
                isMobile ? "click-dropdown" : "hover-dropdown"
              }`}
              onClick={isMobile ? handleDropdownClick : undefined}
              onMouseEnter={!isMobile ? () => setShowDropdown(true) : undefined}
              onMouseLeave={
                !isMobile ? () => setShowDropdown(false) : undefined
              }
            >
              <Link
                // to="/courses"
                // onClick={closeMenus}
                className="nav-link d-flex align-items-center justify-content-center text-white nav-link-custom"
              >
                Courses <ChevronDown size={16} className="ms-1" />
              </Link>

              {showDropdown && (
                <div className="dropdown-menu show custom-dropdown bg-white text-black">
                  <Link
                    className="dropdown-item text-black"
                    to="/courses/tnpsc"
                    onClick={closeMenus}
                  >
                    TNPSC Exams
                  </Link>
                  <Link
                    className="dropdown-item text-black"
                    to="/courses/police"
                    onClick={closeMenus}
                  >
                    Police Exams
                  </Link>
                  <Link
                    className="dropdown-item text-black"
                    to="/courses/banking"
                    onClick={closeMenus}
                  >
                    Banking Exams
                  </Link>
                  <Link
                    className="dropdown-item text-black"
                    to="/courses/other"
                    onClick={closeMenus}
                  >
                    Others Exams
                  </Link>
                  <Link
                    className="dropdown-item text-black"
                    to="/courses/school"
                    onClick={closeMenus}
                  >
                    School Exams
                  </Link>
                </div>
              )}
            </div>

            <Nav.Link
              as={Link}
              to="/success-stories"
              className="nav-link-custom"
              onClick={closeMenus}
            >
              Success Stories
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/contact"
              className="nav-link-custom"
              onClick={closeMenus}
            >
              Contact
            </Nav.Link>
          </Nav>

          <div className="text-center mt-3 mt-lg-0">
            <Button
              as={Link}
              to="/contact"
              variant="light"
              className="px-4"
              style={{ borderRadius: "8px" }}
              onClick={closeMenus}
            >
              Enroll Now
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
