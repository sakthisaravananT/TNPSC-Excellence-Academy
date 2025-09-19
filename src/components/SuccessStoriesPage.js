// // "use client";

// // import { useState } from "react";
// // // import Image from "next/image";

// // export default function SuccessStoriesPage() {
// //   const [activeTab, setActiveTab] = useState("tnpsc");

// //   const tabs = [
// //     { id: "tnpsc", label: "TNPSC" },
// //     { id: "police", label: "Police Exams" },
// //     { id: "banking", label: "Banking" },
// //     { id: "school", label: "School Achievements" },
// //   ];

// //   const tabContent = {
// //     tnpsc: [
//       {
//         name: "Priya Raman",
//         exam: "TNPSC Group I",
//         position: "Assistant Commissioner",
//         year: "2023",
//         quote:
//           "Excellence Academy's structured approach and mock interviews were crucial for my success.",
//         image: "/placeholder.svg?height=300&width=300",
//       },
//       {
//         name: "Karthik Sundaram",
//         exam: "TNPSC Group II",
//         position: "Commercial Tax Officer",
//         year: "2022",
//         quote:
//           "The faculty's guidance and comprehensive study materials helped me secure a top rank.",
//         image: "/placeholder.svg?height=300&width=300",
//       },
//       {
//         name: "Lakshmi Narayanan",
//         exam: "TNPSC VAO",
//         position: "Village Administrative Officer",
//         year: "2023",
//         quote:
//           "The specialized coaching for VAO exam was exactly what I needed to succeed.",
//         image: "/placeholder.svg?height=300&width=300",
//       },
//       {
//         name: "Ramesh Kumar",
//         exam: "TNPSC Group IV",
//         position: "Junior Assistant",
//         year: "2022",
//         quote:
//           "The regular mock tests and performance analysis helped me improve consistently.",
//         image: "/placeholder.svg?height=300&width=300",
//       },
//       {
//         name: "Divya Prakash",
//         exam: "TNPSC Group I",
//         position: "Deputy Collector",
//         year: "2021",
//         quote:
//           "Excellence Academy's mentorship program was instrumental in my success.",
//         image: "/placeholder.svg?height=300&width=300",
//       },
//       {
//         name: "Senthil Kumar",
//         exam: "TNPSC Group II",
//         position: "Sub-Registrar",
//         year: "2022",
//         quote:
//           "The personalized attention and guidance from faculty made all the difference.",
//         image: "/placeholder.svg?height=300&width=300",
//       },
// //     ],
// //     police: [
// //       {
// //         name: "Rajesh Kannan",
// //         exam: "Police SI Exam",
// //         position: "Sub-Inspector",
// //         year: "2023",
// //         quote:
// //           "The physical training along with academic preparation was crucial for my success.",
// //         image: "/placeholder.svg?height=300&width=300",
// //       },
// //       {
// //         name: "Meena Kumari",
// //         exam: "Police SI Exam",
// //         position: "Sub-Inspector",
// //         year: "2022",
// //         quote:
// //           "Excellence Academy's women-focused training helped me overcome challenges.",
// //         image: "/placeholder.svg?height=300&width=300",
// //       },
// //       {
// //         name: "Prakash Raj",
// //         exam: "Police Constable Exam",
// //         position: "Police Constable",
// //         year: "2023",
// //         quote:
// //           "The comprehensive preparation and physical training were key to my selection.",
// //         image: "/placeholder.svg?height=300&width=300",
// //       },
// //       {
// //         name: "Vijay Kumar",
// //         exam: "Police SI Exam",
// //         position: "Sub-Inspector",
// //         year: "2021",
// //         quote:
// //           "The interview coaching and personality development sessions were invaluable.",
// //         image: "/placeholder.svg?height=300&width=300",
// //       },
// //     ],
// //     banking: [
// //       {
// //         name: "Arun Kumar",
// //         exam: "IBPS PO",
// //         position: "Probationary Officer",
// //         year: "2023",
// //         quote:
// //           "The banking awareness sessions and mock interviews were crucial for my selection.",
// //         image: "/placeholder.svg?height=300&width=300",
// //       },
// //       {
// //         name: "Preethi Sharma",
// //         exam: "SBI PO",
// //         position: "Probationary Officer",
// //         year: "2022",
// //         quote:
// //           "Excellence Academy's comprehensive approach helped me crack one of the toughest exams.",
// //         image: "/placeholder.svg?height=300&width=300",
// //       },
// //       {
// //         name: "Ganesh Iyer",
// //         exam: "IBPS Clerk",
// //         position: "Bank Clerk",
// //         year: "2023",
// //         quote:
// //           "The regular mock tests and performance analysis helped me improve consistently.",
// //         image: "/placeholder.svg?height=300&width=300",
// //       },
// //     ],
// //     school: [
// //       {
// //         name: "Kavitha Rajan",
// //         achievement: "State Rank 5",
// //         exam: "12th Board Exam (State Board)",
// //         year: "2023",
// //         quote:
// //           "The personalized attention and regular tests helped me secure a state rank.",
// //         image: "/placeholder.svg?height=300&width=300",
// //       },
// //       {
// //         name: "Rahul Krishnan",
// //         achievement: "NEET Qualification",
// //         exam: "NEET with 650+ score",
// //         year: "2022",
// //         quote:
// //           "Excellence Academy's specialized NEET coaching was instrumental in my success.",
// //         image: "/placeholder.svg?height=300&width=300",
// //       },
// //       {
// //         name: "Sneha Lakshmi",
// //         achievement: "District Rank 2",
// //         exam: "10th Board Exam (CBSE)",
// //         year: "2023",
// //         quote:
// //           "The faculty's guidance and support helped me achieve this milestone.",
// //         image: "/placeholder.svg?height=300&width=300",
// //       },
// //       {
// //         name: "Arjun Menon",
// //         achievement: "JEE Advanced Qualification",
// //         exam: "JEE Advanced with AIR 2500",
// //         year: "2022",
// //         quote:
// //           "The rigorous preparation and mock tests were key to my JEE success.",
// //         image: "/placeholder.svg?height=300&width=300",
// //       },
// //     ],
// //   };

// //   return (
// //     <div className="w-full">
// //       <div className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 border-b">
// //         {tabs.map((tab) => (
// //           <button
// //             key={tab.id}
// //             onClick={() => setActiveTab(tab.id)}
// //             className={`py-3 font-medium text-center transition-colors ${
// //               activeTab === tab.id
// //                 ? "border-b-2 border-blue-600 text-blue-600"
// //                 : "text-slate-600 hover:text-blue-600"
// //             }`}
// //           >
// //             {tab.label}
// //           </button>
// //         ))}
// //       </div>

// //       <div className="mt-6">
// //         {Object.entries(tabContent).map(([key, stories]) => (
// //           <div key={key} className={activeTab === key ? "block" : "hidden"}>
// //             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //               {stories.map((story, index) => (
// //                 <div
// //                   key={index}
// //                   className="bg-white rounded-lg shadow-md overflow-hidden"
// //                 >
// //                   <div className="relative h-[200px]">
// //                     <img
// //                       src={story.image || "/placeholder.svg"}
// //                       alt={story.name}
// //                       fill
// //                       className="object-cover"
// //                     />
// //                   </div>
// //                   <div className="p-6">
// //                     <h3 className="text-xl font-semibold mb-1">{story.name}</h3>
// //                     <p className="text-blue-700 font-medium mb-1">
// //                       {story.position || story.achievement}
// //                     </p>
// //                     <p className="text-slate-600 text-sm mb-3">
// //                       {story.exam} - {story.year}
// //                     </p>
// //                     <blockquote className="italic text-slate-700 text-sm border-l-2 border-blue-600 pl-3">
// //                       "{story.quote}"
// //                     </blockquote>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// import React, { useState } from "react";
// import { Container, Row, Col, Card, Tabs, Tab, Nav } from "react-bootstrap";
// import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS

// export default function SuccessStoriesPage() {
//   const [key, setKey] = useState("tnpsc"); // State for managing active tab

//   return (
//     <main className="flex-1">
//       {/* Hero Section */}
// {/* <section className="bg-primary text-white py-5"> */}
// <section className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-400 text-white py-5">
//   <Container className="text-center">
//     <h1 className="display-4 fw-bold mb-3">Our Success Stories</h1>
//     <p
//       className="lead mx-auto"
//       style={{ maxWidth: "800px", color: "rgba(255, 255, 255, 0.8)" }}
//     >
//       Meet our successful students who achieved their dreams with our
//       guidance.
//     </p>
//   </Container>
// </section>

//       {/* Success Stories Section */}
//       <section className="py-5">
//         <Container>
//           <Tabs
//             id="success-stories-tabs"
//             activeKey={key}
//             onSelect={(k) => setKey(k)}
//             className="mb-4 d-grid d-md-flex"
//           >
//             <Nav className="row row-cols-2 row-cols-md-4 g-2 mb-4">
//               <Nav.Item>
//                 <Nav.Link eventKey="tnpsc">TNPSC</Nav.Link>
//               </Nav.Item>
//               <Nav.Item>
//                 <Nav.Link eventKey="police">Police Exams</Nav.Link>
//               </Nav.Item>
//               <Nav.Item>
//                 <Nav.Link eventKey="banking">Banking</Nav.Link>
//               </Nav.Item>
//               <Nav.Item>
//                 <Nav.Link eventKey="school">School Achievements</Nav.Link>
//               </Nav.Item>
//             </Nav>

//             {/* TNPSC Tab */}
//             <Tab eventKey="tnpsc" title="TNPSC">
//               <Row className="g-4">
//                 {[
//                   {
//                     name: "Priya Raman",
//                     exam: "TNPSC Group I",
//                     position: "Assistant Commissioner",
//                     year: "2023",
//                     quote:
//                       "Excellence Academy's structured approach and mock interviews were crucial for my success.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Karthik Sundaram",
//                     exam: "TNPSC Group II",
//                     position: "Commercial Tax Officer",
//                     year: "2022",
//                     quote:
//                       "The faculty's guidance and comprehensive study materials helped me secure a top rank.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Lakshmi Narayanan",
//                     exam: "TNPSC VAO",
//                     position: "Village Administrative Officer",
//                     year: "2023",
//                     quote:
//                       "The specialized coaching for VAO exam was exactly what I needed to succeed.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Ramesh Kumar",
//                     exam: "TNPSC Group IV",
//                     position: "Junior Assistant",
//                     year: "2022",
//                     quote:
//                       "The regular mock tests and performance analysis helped me improve consistently.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Divya Prakash",
//                     exam: "TNPSC Group I",
//                     position: "Deputy Collector",
//                     year: "2021",
//                     quote:
//                       "Excellence Academy's mentorship program was instrumental in my success.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Senthil Kumar",
//                     exam: "TNPSC Group II",
//                     position: "Sub-Registrar",
//                     year: "2022",
//                     quote:
//                       "The personalized attention and guidance from faculty made all the difference.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                 ].map((story, index) => (
//                   <Col xs={12} md={4} key={index}>
//                     <Card className="border-0 shadow-sm overflow-hidden h-100">
//                       <div style={{ position: "relative", height: "200px" }}>
//                         <Card.Img
//                           variant="top"
//                           src={story.image || "/placeholder.svg"}
//                           alt={story.name}
//                           style={{
//                             objectFit: "cover",
//                             height: "100%",
//                             width: "100%",
//                           }}
//                         />
//                       </div>
//                       <Card.Body className="pt-3">
//                         <Card.Title className="h5 fw-semibold mb-1">
//                           {story.name}
//                         </Card.Title>
//                         <Card.Subtitle className="text-primary fw-medium mb-1">
//                           {story.position}
//                         </Card.Subtitle>
//                         <Card.Text className="text-muted small mb-3">
//                           {story.exam} - {story.year}
//                         </Card.Text>
//                         <blockquote className="blockquote fst-italic text-secondary small border-start border-2 border-primary ps-3">
//                           "{story.quote}"
//                         </blockquote>
//                       </Card.Body>
//                     </Card>
//                   </Col>
//                 ))}
//               </Row>
//             </Tab>

//             {/* Police Exams Tab */}
//             <Tab eventKey="police" title="Police Exams">
//               <Row className="g-4">
//                 {[
//                   {
//                     name: "Rajesh Kannan",
//                     exam: "Police SI Exam",
//                     position: "Sub-Inspector",
//                     year: "2023",
//                     quote:
//                       "The physical training along with academic preparation was crucial for my success.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Meena Kumari",
//                     exam: "Police SI Exam",
//                     position: "Sub-Inspector",
//                     year: "2022",
//                     quote:
//                       "Excellence Academy's women-focused training helped me overcome challenges.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Prakash Raj",
//                     exam: "Police Constable Exam",
//                     position: "Police Constable",
//                     year: "2023",
//                     quote:
//                       "The comprehensive preparation and physical training were key to my selection.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Vijay Kumar",
//                     exam: "Police SI Exam",
//                     position: "Sub-Inspector",
//                     year: "2021",
//                     quote:
//                       "The interview coaching and personality development sessions were invaluable.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                 ].map((story, index) => (
//                   <Col xs={12} md={4} key={index}>
//                     <Card className="border-0 shadow-sm overflow-hidden h-100">
//                       <div style={{ position: "relative", height: "200px" }}>
//                         <Card.Img
//                           variant="top"
//                           src={story.image || "/placeholder.svg"}
//                           alt={story.name}
//                           style={{
//                             objectFit: "cover",
//                             height: "100%",
//                             width: "100%",
//                           }}
//                         />
//                       </div>
//                       <Card.Body className="pt-3">
//                         <Card.Title className="h5 fw-semibold mb-1">
//                           {story.name}
//                         </Card.Title>
//                         <Card.Subtitle className="text-primary fw-medium mb-1">
//                           {story.position}
//                         </Card.Subtitle>
//                         <Card.Text className="text-muted small mb-3">
//                           {story.exam} - {story.year}
//                         </Card.Text>
//                         <blockquote className="blockquote fst-italic text-secondary small border-start border-2 border-primary ps-3">
//                           "{story.quote}"
//                         </blockquote>
//                       </Card.Body>
//                     </Card>
//                   </Col>
//                 ))}
//               </Row>
//             </Tab>

//             {/* Banking Tab */}
//             <Tab eventKey="banking" title="Banking">
//               <Row className="g-4">
//                 {[
//                   {
//                     name: "Arun Kumar",
//                     exam: "IBPS PO",
//                     position: "Probationary Officer",
//                     year: "2023",
//                     quote:
//                       "The banking awareness sessions and mock interviews were crucial for my selection.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Preethi Sharma",
//                     exam: "SBI PO",
//                     position: "Probationary Officer",
//                     year: "2022",
//                     quote:
//                       "Excellence Academy's comprehensive approach helped me crack one of the toughest exams.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Ganesh Iyer",
//                     exam: "IBPS Clerk",
//                     position: "Bank Clerk",
//                     year: "2023",
//                     quote:
//                       "The regular mock tests and performance analysis helped me improve consistently.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                 ].map((story, index) => (
//                   <Col xs={12} md={4} key={index}>
//                     <Card className="border-0 shadow-sm overflow-hidden h-100">
//                       <div style={{ position: "relative", height: "200px" }}>
//                         <Card.Img
//                           variant="top"
//                           src={story.image || "/placeholder.svg"}
//                           alt={story.name}
//                           style={{
//                             objectFit: "cover",
//                             height: "100%",
//                             width: "100%",
//                           }}
//                         />
//                       </div>
//                       <Card.Body className="pt-3">
//                         <Card.Title className="h5 fw-semibold mb-1">
//                           {story.name}
//                         </Card.Title>
//                         <Card.Subtitle className="text-primary fw-medium mb-1">
//                           {story.position}
//                         </Card.Subtitle>
//                         <Card.Text className="text-muted small mb-3">
//                           {story.exam} - {story.year}
//                         </Card.Text>
//                         <blockquote className="blockquote fst-italic text-secondary small border-start border-2 border-primary ps-3">
//                           "{story.quote}"
//                         </blockquote>
//                       </Card.Body>
//                     </Card>
//                   </Col>
//                 ))}
//               </Row>
//             </Tab>

//             {/* School Achievements Tab */}
//             <Tab eventKey="school" title="School Achievements">
//               <Row className="g-4">
//                 {[
//                   {
//                     name: "Kavitha Rajan",
//                     achievement: "State Rank 5",
//                     exam: "12th Board Exam (State Board)",
//                     year: "2023",
//                     quote:
//                       "The personalized attention and regular tests helped me secure a state rank.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Rahul Krishnan",
//                     achievement: "NEET Qualification",
//                     exam: "NEET with 650+ score",
//                     year: "2022",
//                     quote:
//                       "Excellence Academy's specialized NEET coaching was instrumental in my success.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Sneha Lakshmi",
//                     achievement: "District Rank 2",
//                     exam: "10th Board Exam (CBSE)",
//                     year: "2023",
//                     quote:
//                       "The faculty's guidance and support helped me achieve this milestone.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                   {
//                     name: "Arjun Menon",
//                     achievement: "JEE Advanced Qualification",
//                     exam: "JEE Advanced with AIR 2500",
//                     year: "2022",
//                     quote:
//                       "The rigorous preparation and mock tests were key to my JEE success.",
//                     image: "/placeholder.svg?height=300&width=300",
//                   },
//                 ].map((story, index) => (
//                   <Col xs={12} md={4} key={index}>
//                     <Card className="border-0 shadow-sm overflow-hidden h-100">
//                       <div style={{ position: "relative", height: "200px" }}>
//                         <Card.Img
//                           variant="top"
//                           src={story.image || "/placeholder.svg"}
//                           alt={story.name}
//                           style={{
//                             objectFit: "cover",
//                             height: "100%",
//                             width: "100%",
//                           }}
//                         />
//                       </div>
//                       <Card.Body className="pt-3">
//                         <Card.Title className="h5 fw-semibold mb-1">
//                           {story.name}
//                         </Card.Title>
//                         <Card.Subtitle className="text-primary fw-medium mb-1">
//                           {story.achievement}
//                         </Card.Subtitle>
//                         <Card.Text className="text-muted small mb-3">
//                           {story.exam} - {story.year}
//                         </Card.Text>
//                         <blockquote className="blockquote fst-italic text-secondary small border-start border-2 border-primary ps-3">
//                           "{story.quote}"
//                         </blockquote>
//                       </Card.Body>
//                     </Card>
//                   </Col>
//                 ))}
//               </Row>
//             </Tab>
//           </Tabs>
//         </Container>
//       </section>

//       {/* Statistics Section */}
//       <section className="py-5 bg-light">
//         <Container>
//           <div className="text-center mb-5">
//             <h2 className="h2 fw-bold mb-3">Our Success in Numbers</h2>
//             <p
//               className="lead text-muted mx-auto"
//               style={{ maxWidth: "800px" }}
//             >
//               Excellence Academy has consistently produced top results across
//               various competitive exams.
//             </p>
//           </div>
//           <Row className="g-4">
//             {[
//               {
//                 count: "500+",
//                 label: "TNPSC Selections",
//                 description: "Over the past 5 years",
//               },
//               {
//                 count: "300+",
//                 label: "Police Exam Selections",
//                 description: "Including SI and Constable positions",
//               },
//               {
//                 count: "250+",
//                 label: "Banking Selections",
//                 description: "In various nationalized banks",
//               },
//               {
//                 count: "1000+",
//                 label: "School Toppers",
//                 description: "Across different boards and standards",
//               },
//             ].map((stat, index) => (
//               <Col xs={12} sm={6} lg={3} key={index}>
//                 <Card className="border-0 shadow-sm h-100">
//                   <Card.Body className="pt-4 pb-4">
//                     <div className="text-center">
//                       <h3 className="display-4 fw-bold text-primary mb-2">
//                         {stat.count}
//                       </h3>
//                       <p className="h5 fw-semibold mb-2">{stat.label}</p>
//                       <p className="text-muted small">{stat.description}</p>
//                     </div>
//                   </Card.Body>
//                 </Card>
//               </Col>
//             ))}
//           </Row>
//         </Container>
//       </section>
//     </main>
//   );
// }

import React, { useState } from "react";
import { Container, Tabs, Tab, Row, Col, Card } from "react-bootstrap";
import "./SuccessStoriesPage.css";
import CountUp from "react-countup";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const successStories = {
  tnpsc: [
    {
      name: "Priya Raman",
      exam: "TNPSC Group I",
      position: "Assistant Commissioner",
      year: "2023",
      quote:
        "Excellence Academy's structured approach and mock interviews were crucial for my success.",
      image:
        "https://i.pinimg.com/736x/f2/11/69/f211696c39a77239d4620239e88ae506.jpg",
    },
    {
      name: "Karthik Sundaram",
      exam: "TNPSC Group II",
      position: "Commercial Tax Officer",
      year: "2022",
      quote:
        "The faculty's guidance and comprehensive study materials helped me secure a top rank.",
      image:
        "https://i.pinimg.com/736x/ec/f5/d1/ecf5d1921d3cda914733e6c4af0889fa.jpg",
    },
    {
      name: "Lakshmi Narayanan",
      exam: "TNPSC VAO",
      position: "Village Administrative Officer",
      year: "2023",
      quote:
        "The specialized coaching for VAO exam was exactly what I needed to succeed.",
      image:
        "https://i.pinimg.com/736x/c7/a0/b4/c7a0b42e365da5850388339d1822b723.jpg",
    },
  ],
  police: [
    {
      name: "Meena Kumari",
      exam: "Police SI Exam",
      position: "Sub-Inspector",
      year: "2022",
      quote:
        "Excellence Academy's women-focused training helped me overcome challenges.",
      image:
        "https://i.pinimg.com/736x/bd/4d/62/bd4d62c6d1fb6197f9d4df3565373532.jpg",
    },
    {
      name: "Rajesh Kumar",
      exam: "Police Constable Exam",
      position: "Police Constable",
      year: "2021",
      quote: "Consistent tests and physical training were key to my success.",
      image:
        "https://i.pinimg.com/736x/eb/dd/09/ebdd099606e3d20712c13ca62b36ba50.jpg",
    },
    {
      name: "Anitha R",
      exam: "TNUSRB",
      position: "SI",
      year: "2023",
      quote:
        "The academy's focused curriculum helped me clear the exam on the first attempt.",
      image:
        "https://i.pinimg.com/736x/1c/87/32/1c873239b454fa9adfb1c0fd1a310d95.jpg",
    },
  ],
  banking: [
    {
      name: "Suresh M",
      exam: "IBPS PO",
      position: "Probationary Officer",
      year: "2022",
      quote: "Mock tests and doubt-clearing sessions made a real difference.",
      image:
        "https://i.pinimg.com/736x/86/8c/89/868c892077f17c139ad95b0d160c5c5a.jpg",
    },
    {
      name: "Divya P",
      exam: "SBI Clerk",
      position: "Junior Associate",
      year: "2023",
      quote: "Thanks to the clear and practical teaching methods!",
      image:
        "https://i.pinimg.com/736x/ac/92/15/ac92154a995a37286c3aa8ba0df5016d.jpg",
    },
    {
      name: "Ravi Kumar",
      exam: "IBPS Clerk",
      position: "Bank Clerk",
      year: "2021",
      quote: "A structured schedule helped me stay on track.",
      image:
        "https://i.pinimg.com/736x/dd/d1/bf/ddd1bf1c6b282347c6b49ccda4f2659a.jpg",
    },
  ],
  school: [
    {
      name: "Sneha R",
      exam: "12th Public Exam",
      position: "State Rank Holder",
      year: "2023",
      quote: "Thanks to individual attention and exam strategies!",
      image:
        "https://i.pinimg.com/736x/6e/8a/0a/6e8a0a172b31d7b5a948fccca71a772f.jpg",
    },
    {
      name: "Vignesh V",
      exam: "10th Board Exam",
      position: "District Topper",
      year: "2022",
      quote: "Weekly tests and feedback boosted my confidence.",
      image:
        "https://i.pinimg.com/736x/95/9e/6e/959e6e2f956076ea19ef8d5cfd14d2a0.jpg",
    },
    {
      name: "Anjali M",
      exam: "12th Public Exam",
      position: "Top Scorer in School",
      year: "2023",
      quote: "Focused coaching and support made all the difference.",
      image:
        "https://i.pinimg.com/736x/f2/11/69/f211696c39a77239d4620239e88ae506.jpg",
    },
  ],
};

const stats = [
  {
    count: "500+",
    label: "TNPSC Selections",
    description: "Over the past 5 years",
  },
  {
    count: "300+",
    label: "Police Exam Selections",
    description: "Including SI and Constable positions",
  },
  {
    count: "250+",
    label: "Banking Selections",
    description: "In various nationalized banks",
  },
  {
    count: "1000+",
    label: "School Toppers",
    description: "Across different boards and standards",
  },
];

const tabLabels = {
  tnpsc: "TNPSC",
  police: "Police Exams",
  banking: "Banking",
  school: "School Achievements",
};

// const SuccessStoriesPage = () => {
//   const [key, setKey] = useState("tnpsc");

//   const renderCards = (category) =>
//     successStories[category].map((story, index) => (
//       <Col key={index} sm={12} md={6} lg={4} className="mb-4">
//         <Card className="success-card h-100 border-0">
//           <Card.Img
//             variant="top"
//             src={story.image}
//             style={{ height: "220px", objectFit: "cover" }}
//           />
//           <Card.Body>
//             <Card.Title className="fw-bold">{story.name}</Card.Title>
//             <Card.Subtitle className="mb-2 text-primary">
//               {story.position}
//             </Card.Subtitle>
//             <Card.Text className="text-muted small mb-1">
//               {story.exam} - {story.year}
//             </Card.Text>
//             <Card.Text className="fst-italic text-secondary small">
//               “{story.quote}”
//             </Card.Text>
//           </Card.Body>
//         </Card>
//       </Col>
//     ));

//   return (
//     <main className="flex-1">
//       <Container className="py-4">
//         <h2 className="mb-4 text-center">Our Success Stories</h2>

//         <Tabs
//           id="success-stories-tabs"
//           activeKey={key}
//           onSelect={(k) => setKey(k)}
//           className="custom-tab mb-4 justify-content-center"
//           fill
//         >
//           <Tab eventKey="tnpsc" title="TNPSC">
//             <Row>{renderCards("tnpsc")}</Row>
//           </Tab>
//           <Tab eventKey="police" title="Police Exams">
//             <Row>{renderCards("police")}</Row>
//           </Tab>
//           <Tab eventKey="banking" title="Banking">
//             <Row>{renderCards("banking")}</Row>
//           </Tab>
//           <Tab eventKey="school" title="School Achievements">
//             <Row>{renderCards("school")}</Row>
//           </Tab>
//         </Tabs>
//       </Container>
//     </main>
//   );
// };

// export default SuccessStoriesPage;

const SuccessStoriesPage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);
  const [activeTab, setActiveTab] = useState("tnpsc");

  return (
    <main className="flex-1 overflow-hidden">
      <section className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-400 text-white py-5">
        <Container
          className="text-center"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          <h1
            className="display-4 fw-bold mb-3"
            data-aos="fade-left"
            data-aos-duration="800"
          >
            Our Success Stories
          </h1>
          <p
            className="lead mx-auto"
            style={{ maxWidth: "800px", color: "rgba(255, 255, 255, 0.8)" }}
            data-aos="fade-right"
            data-aos-duration="800"
            data-aos-delay="200"
          >
            Meet our successful students who achieved their dreams with our
            guidance.
          </p>
        </Container>
      </section>
      <div className="page-container">
        <h2 className="title" data-aos="fade-right" data-aos-duration="800">
          Our Success Stories
        </h2>

        <div className="tabs" data-aos="fade-left" data-aos-duration="800">
          {Object.keys(successStories).map((key) => (
            <button
              key={key}
              className={`tab-button ${activeTab === key ? "active" : ""}`}
              onClick={() => setActiveTab(key)}
            >
              {tabLabels[key]}
            </button>
          ))}
        </div>

        <div
          className="card-grid"
          data-aos="fade-right"
          data-aos-duration="800"
        >
          {successStories[activeTab].map((story, index) => (
            <div className="card" key={index}>
              <img src={story.image} alt={story.name} className="card-img" />
              <div className="card-body">
                <h3 className="card-title">{story.name}</h3>
                <p className="card-subtitle">{story.position}</p>
                <p className="card-text poppins exam-year">
                  {story.exam} - {story.year}
                </p>
                <p className="card-quote poppins">“{story.quote}”</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <section className="py-5" style={{ backgroundColor: "#f8fafc" }}>
        <Container>
          <div
            className="text-center mb-5"
            data-aos="fade-left"
            data-aos-duration="800"
          >
            <h2
              className="fw-bold display-6 mb-3"
              data-aos="fade-left"
              data-aos-duration="800"
            >
              Our Success in Numbers
            </h2>
            <p
              className="text-muted mx-auto"
              style={{ maxWidth: "800px" }}
              data-aos="fade-right"
              data-aos-duration="800"
            >
              Excellence Academy has consistently produced top results across
              various competitive exams.
            </p>
          </div>
          <Row className="g-4" data-aos="fade-up" data-aos-duration="800">
            {stats.map((stat, index) => {
              // Extract numeric part from count string (remove non-digit chars)
              const numericCount = parseInt(stat.count.replace(/\D/g, ""), 10);

              return (
                <Col key={index} xs={12} sm={6} lg={3}>
                  <Card
                    className="h-100 border-0 shadow-sm text-center"
                    style={{ cursor: "pointer" }}
                  >
                    <Card.Body className="py-4">
                      <h3 className="text-primary fw-bold fs-2 mb-2">
                        <CountUp start={0} end={numericCount} duration={7} />
                        {stat.count.includes("+") && "+"}
                      </h3>
                      <h5 className="fw-semibold mb-2">{stat.label}</h5>
                      <p className="text-muted small">{stat.description}</p>
                    </Card.Body>
                  </Card>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>
      ;
    </main>
  );
};

export default SuccessStoriesPage;
