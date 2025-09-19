import React from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
// import { ChevronRight, ArrowLeft, CheckCircle } from "lucide-react";
import {
  Clock,
  IndianRupee,
  Calendar,
  Users,
  CheckCircle,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Card, Button, Container, Row, Col } from "react-bootstrap";
import { Tabs, Tab } from "react-bootstrap";
import "./CourseTabs.css";

// import courseDetails from "../data/courseDetails";
// import categoryNames from "../data/categoryNames";
// import "../styles/ExamDetails.css";

export default function ExamDetailsPage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);
  // const courseDetails = {
  //   tnpsc: {
  //     "group-i": {
  //       title: "Group I",
  //       description:
  //         "Comprehensive coaching for TNPSC Group I examination including Civil Services.",
  //       overview:
  //         "Our Group I coaching program is designed to prepare candidates for one of the most prestigious examinations conducted by TNPSC. The program covers all aspects of the examination including prelims, mains, and interview preparation.",
  //       syllabus: [
  //         "Indian Polity and Governance",
  //         "Indian Economy and Social Development",
  //         "History of India and Indian National Movement",
  //         "Geography of India",
  //         "Current Events of National and International Importance",
  //         "Tamil Language and Literature",
  //         "Aptitude and Mental Ability",
  //       ],
  //       eligibility:
  //         "Graduates from any recognized university with a minimum of 58% marks (45% for SC/ST candidates).",
  //       faculty: [
  //         {
  //           name: "Dr. Priya Sharma",
  //           qualification: "Ph.D. in Public Administration",
  //           experience:
  //             "15+ years of teaching experience, former TNPSC examiner",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //         {
  //           name: "Mr. Ramesh Kumar",
  //           qualification: "M.A. in History",
  //           experience: "12+ years of experience in civil services coaching",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //     "group-ii-iia": {
  //       title: "Group II & IIA",
  //       description:
  //         "Structured coaching program for Group II and IIA examinations.",
  //       overview:
  //         "Our Group II & IIA coaching program is comprehensive and covers all aspects of the examination. The program includes regular mock tests, performance analysis, and personalized guidance.",
  //       syllabus: [
  //         "General Studies",
  //         "Aptitude and Mental Ability",
  //         "General Tamil/General English",
  //         "Current Events of National and International Importance",
  //         "History and Culture of India with emphasis on Tamil Nadu",
  //         "Indian Polity and Economy",
  //       ],
  //       eligibility: "Graduates from any recognized university.",
  //       faculty: [
  //         {
  //           name: "Ms. Lakshmi Narayan",
  //           qualification: "M.A. in Political Science",
  //           experience: "10+ years of experience in TNPSC coaching",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //     "group-iv": {
  //       title: "Group IV",
  //       description: "Focused coaching for TNPSC Group IV with examination.",
  //       overview:
  //         "Our Group IV coaching program is designed to help candidates prepare for clerical and equivalent positions. The program focuses on building a strong foundation in all subjects with special emphasis on general knowledge and aptitude.",
  //       syllabus: [
  //         "General Tamil/General English",
  //         "Mathematics",
  //         "General Knowledge",
  //         "General Science",
  //         "Current Events",
  //       ],
  //       eligibility: "10th/12th pass from recognized board.",
  //       faculty: [
  //         {
  //           name: "Mr. Karthik Rajan",
  //           qualification: "M.Sc. in Mathematics",
  //           experience: "8+ years of experience in TNPSC coaching",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //     vao: {
  //       title: "VAO",
  //       description:
  //         "Specialized coaching for Village Administrative Officer examination.",
  //       overview:
  //         "Our VAO coaching program is tailored to prepare candidates for the Village Administrative Officer examination. The program covers all aspects of rural administration, land survey basics, and revenue department knowledge.",
  //       syllabus: [
  //         "General Tamil",
  //         "General English",
  //         "Mathematics",
  //         "General Science",
  //         "Rural Development and Local Administration",
  //         "Land Survey Basics",
  //       ],
  //       eligibility: "10th pass from recognized board.",
  //       faculty: [
  //         {
  //           name: "Mr. Senthil Kumar",
  //           qualification: "Former VAO with 10+ years of field experience",
  //           experience: "5+ years of teaching experience",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //   },
  //   police: {
  //     "sub-inspector": {
  //       title: "Sub-Inspector (SI) Exam",
  //       description:
  //         "Comprehensive coaching for Police Sub-Inspector recruitment examinations.",
  //       overview:
  //         "Our SI Exam coaching program is designed to prepare candidates for both written examination and physical tests. The program includes regular mock tests, physical training, and interview preparation.",
  //       syllabus: [
  //         "General Knowledge and Current Affairs",
  //         "Reasoning and Mental Ability",
  //         "Quantitative Aptitude",
  //         "Language Proficiency",
  //         "Physical Training",
  //         "Interview Preparation",
  //       ],
  //       eligibility:
  //         "Graduates from any recognized university with required physical standards.",
  //       faculty: [
  //         {
  //           name: "Mr. Rajesh Kannan",
  //           qualification: "Former Police Officer",
  //           experience:
  //             "12+ years of experience in police recruitment coaching",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //         {
  //           name: "Ms. Meena Kumari",
  //           qualification: "Physical Training Expert",
  //           experience: "8+ years of experience in physical training",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //     "police-constable": {
  //       title: "Police Constable Recruitment",
  //       description:
  //         "Focused coaching for Police Constable recruitment examinations.",
  //       overview:
  //         "Our Police Constable coaching program is designed to prepare candidates for both written examination and physical tests. The program includes basic to advanced preparation, physical fitness training, and regular mock tests.",
  //       syllabus: [
  //         "General Knowledge",
  //         "Reasoning",
  //         "Arithmetic",
  //         "Language Proficiency",
  //         "Physical Training",
  //       ],
  //       eligibility:
  //         "10th/12th pass from recognized board with required physical standards.",
  //       faculty: [
  //         {
  //           name: "Mr. Vijay Kumar",
  //           qualification: "Former Police Constable",
  //           experience:
  //             "10+ years of experience in police recruitment coaching",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //   },
  //   banking: {
  //     ibps: {
  //       title: "IBPS PO & Clerk",
  //       description:
  //         "Comprehensive coaching for IBPS Probationary Officer and Clerk examinations.",
  //       overview:
  //         "Our IBPS coaching program is designed to prepare candidates for various banking examinations conducted by the Institute of Banking Personnel Selection. The program covers all aspects of the examination including prelims, mains, and interview preparation.",
  //       syllabus: [
  //         "Reasoning Ability",
  //         "Quantitative Aptitude",
  //         "English Language",
  //         "General Awareness with special reference to Banking Industry",
  //         "Computer Knowledge",
  //       ],
  //       eligibility: "Graduates from any recognized university.",
  //       faculty: [
  //         {
  //           name: "Mr. Arun Kumar",
  //           qualification: "Former Bank Manager",
  //           experience: "15+ years of experience in banking sector",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //     sbi: {
  //       title: "SBI PO & Clerk",
  //       description:
  //         "Specialized coaching for State Bank of India PO and Clerk examinations.",
  //       overview:
  //         "Our SBI coaching program is tailored to prepare candidates for various examinations conducted by the State Bank of India. The program includes focused preparation, previous year papers analysis, and group discussion practice.",
  //       syllabus: [
  //         "Reasoning Ability",
  //         "Quantitative Aptitude",
  //         "English Language",
  //         "General Awareness",
  //         "Computer Knowledge",
  //         "Descriptive Paper (for PO)",
  //       ],
  //       eligibility: "Graduates from any recognized university.",
  //       faculty: [
  //         {
  //           name: "Ms. Preethi Sharma",
  //           qualification: "MBA in Finance",
  //           experience: "10+ years of experience in banking exam coaching",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //   },
  //   other: {
  //     railways: {
  //       title: "Railways Recruitment",
  //       description:
  //         "Comprehensive coaching for various Railway recruitment examinations.",
  //       overview:
  //         "Our Railways Recruitment coaching program is designed to prepare candidates for various examinations conducted by the Railway Recruitment Board. The program covers both technical and non-technical aspects of the examination.",
  //       syllabus: [
  //         "General Awareness",
  //         "Arithmetic",
  //         "General Intelligence and Reasoning",
  //         "Technical Subjects (for technical posts)",
  //         "General Science",
  //       ],
  //       eligibility:
  //         "Varies based on position - from 10th pass to Engineering graduates.",
  //       faculty: [
  //         {
  //           name: "Mr. Ganesh Iyer",
  //           qualification: "B.Tech in Mechanical Engineering",
  //           experience: "8+ years of experience in technical coaching",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //     ssc: {
  //       title: "SSC Exams",
  //       description:
  //         "Focused coaching for Staff Selection Commission examinations.",
  //       overview:
  //         "Our SSC coaching program is designed to prepare candidates for various examinations conducted by the Staff Selection Commission. The program includes complete syllabus coverage, tier-wise preparation, and interview coaching.",
  //       syllabus: [
  //         "General Intelligence and Reasoning",
  //         "General Awareness",
  //         "Quantitative Aptitude",
  //         "English Comprehension",
  //         "Computer Proficiency (for certain posts)",
  //       ],
  //       eligibility: "Graduates from any recognized university for most posts.",
  //       faculty: [
  //         {
  //           name: "Ms. Sneha Lakshmi",
  //           qualification: "M.A. in English",
  //           experience: "12+ years of experience in competitive exam coaching",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //   },
  //   school: {
  //     "10th-standard": {
  //       title: "10th Standard",
  //       description:
  //         "Comprehensive tuition for 10th standard students across all boards.",
  //       overview:
  //         "Our 10th standard tuition program is designed to help students excel in their board examinations. The program covers all subjects with special emphasis on core subjects like Mathematics, Science, and Languages.",
  //       syllabus: [
  //         "Mathematics",
  //         "Science (Physics, Chemistry, Biology)",
  //         "Social Science",
  //         "Languages (Tamil, English)",
  //         "Optional subjects as per board",
  //       ],
  //       eligibility:
  //         "Students enrolled in 10th standard in any recognized board.",
  //       faculty: [
  //         {
  //           name: "Mr. Arjun Menon",
  //           qualification: "M.Sc. in Physics",
  //           experience: "15+ years of teaching experience",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //         {
  //           name: "Ms. Kavitha Rajan",
  //           qualification: "M.A. in English Literature",
  //           experience: "10+ years of teaching experience",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //     "11th-standard": {
  //       title: "11th Standard",
  //       description:
  //         "Specialized tuition for 11th standard students with focus on foundation building.",
  //       overview:
  //         "Our 11th standard tuition program is designed to build a strong foundation for higher studies. The program covers all subjects with special emphasis on core subjects as per the chosen stream (Science, Commerce, or Arts).",
  //       syllabus: [
  //         "Science Stream: Physics, Chemistry, Biology/Mathematics",
  //         "Commerce Stream: Accountancy, Business Studies, Economics, Mathematics",
  //         "Arts Stream: History, Geography, Political Science, Economics",
  //         "Languages (Tamil, English)",
  //       ],
  //       eligibility:
  //         "Students enrolled in 11th standard in any recognized board.",
  //       faculty: [
  //         {
  //           name: "Dr. Anand Kumar",
  //           qualification: "Ph.D. in Chemistry",
  //           experience: "18+ years of teaching experience",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //     "12th-standard": {
  //       title: "12th Standard",
  //       description:
  //         "Intensive coaching for 12th standard students with focus on board exams and entrance preparations.",
  //       overview:
  //         "Our 12th standard tuition program is designed to help students excel in their board examinations and prepare for various entrance examinations. The program includes intensive coaching, regular mock tests, and performance analysis.",
  //       syllabus: [
  //         "Science Stream: Physics, Chemistry, Biology/Mathematics",
  //         "Commerce Stream: Accountancy, Business Studies, Economics, Mathematics",
  //         "Arts Stream: History, Geography, Political Science, Economics",
  //         "Languages (Tamil, English)",
  //         "Entrance Exam Preparation (NEET, JEE, etc. for Science stream)",
  //       ],
  //       eligibility:
  //         "Students enrolled in 12th standard in any recognized board.",
  //       faculty: [
  //         {
  //           name: "Mr. Rahul Krishnan",
  //           qualification: "M.Sc. in Mathematics",
  //           experience: "15+ years of teaching experience",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //         {
  //           name: "Dr. Divya Prakash",
  //           qualification: "MBBS, MD",
  //           experience: "8+ years of experience in NEET coaching",
  //           image: "/placeholder.svg?height=100&width=100",
  //         },
  //       ],
  //       image: "/placeholder.svg?height=400&width=800",
  //     },
  //   },
  // };

  // Category names for breadcrumb

  const courseDetails = {
    tnpsc: {
      "group-i": {
        title: "Group I",
        description:
          "Comprehensive coaching for TNPSC Group I examination including Civil Services.",
        overview:
          "Our Group I coaching program is designed to prepare candidates for one of the most prestigious examinations conducted by TNPSC. The program covers all aspects of the examination including prelims, mains, and interview preparation. We focus on in-depth understanding of the syllabus, regular practice, and personalized feedback to ensure success. Our experienced faculty members, including former TNPSC examiner, provide expert guidance and support throughout the preparation journey. The curriculum is regularly updated to align with the latest exam patterns and changes.",
        syllabus: [
          "Indian Polity and Governance",
          "Indian Economy and Social Development",
          "History of India and Indian National Movement",
          "Geography of India",
          "Current Events of National and International Importance",
          "Tamil Language and Literature",
          "Aptitude and Mental Ability",
        ],
        eligibility:
          "Graduates from any recognized university with a minimum of 58% marks (45% for SC/ST candidates). Applicants must also meet the age criteria as specified by TNPSC.",
        programDetails: {
          duration: "12 Months",
          courseFee: "₹45,000",
          batchTimings: [
            "Morning: 9:00 AM - 1:00 PM",
            "Evening: 5:00 PM - 9:00 PM",
          ],
          batchSize: "30-40 students",
        },
        faculty: [
          {
            name: "Dr. Priya Sharma",
            qualification: "Ph.D. in Public Administration",
            experience:
              "15+ years of teaching experience, former TNPSC examiner",
            image:
              "https://i.pinimg.com/736x/fa/74/49/fa7449008ba9978cb5db2633c656fb9b.jpg",
          },
          {
            name: "Mr. Ramesh Kumar",
            qualification: "M.A. in History",
            experience: "12+ years of experience in civil services coaching",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/fa/74/49/fa7449008ba9978cb5db2633c656fb9b.jpg",
      },
      "group-ii-iia": {
        title: "Group II & IIA",
        description:
          "Structured coaching program for Group II and IIA examinations.",
        overview:
          "Our Group II & IIA coaching program is comprehensive and covers all aspects of the examination. The program includes regular mock tests, performance analysis, and personalized guidance. We emphasize on concept clarity and effective test-taking strategies. Our dedicated faculty ensures that each student receives individual attention and support. The curriculum is designed to cover both preliminary and main examinations thoroughly.",
        syllabus: [
          "General Studies",
          "Aptitude and Mental Ability",
          "General Tamil/General English",
          "Current Events of National and International Importance",
          "History and Culture of India with emphasis on Tamil Nadu",
          "Indian Polity and Economy",
        ],
        eligibility:
          "Graduates from any recognized university. Candidates are advised to check the official TNPSC notification for detailed age and educational qualification requirements.",
        programDetails: {
          duration: "9 Months",
          courseFee: "₹35,000",
          batchTimings: [
            "Morning: 9:30 AM - 1:30 PM",
            "Evening: 6:00 PM - 9:00 PM",
          ],
          batchSize: "35-45 students",
        },
        faculty: [
          {
            name: "Ms. Lakshmi Narayan",
            qualification: "M.A. in Political Science",
            experience: "10+ years of experience in TNPSC coaching",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/f2/97/b5/f297b5fcffbeee3ce03964dc9d64a9fb.jpg",
      },
      "group-iv": {
        title: "Group IV",
        description: "Focused coaching for TNPSC Group IV with examination.",
        overview:
          "Our Group IV coaching program is designed to help candidates prepare for clerical and equivalent positions. The program focuses on building a strong foundation in all subjects with special emphasis on general knowledge and aptitude. We provide extensive study materials, regular practice sessions, and doubt-clearing classes to ensure students are well-prepared for the examination.",
        syllabus: [
          "General Tamil/General English",
          "Mathematics",
          "General Knowledge",
          "General Science",
          "Current Events",
        ],
        eligibility:
          "10th/12th pass from recognized board. Specific age limits apply as per TNPSC guidelines.",
        programDetails: {
          duration: "6 Months",
          courseFee: "₹25,000",
          batchTimings: [
            "Morning: 10:00 AM - 1:00 PM",
            "Evening: 5:30 PM - 8:30 PM",
          ],
          batchSize: "40-50 students",
        },
        faculty: [
          {
            name: "Mr. Karthik Rajan",
            qualification: "M.Sc. in Mathematics",
            experience: "8+ years of experience in TNPSC coaching",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/87/0e/68/870e68c0b57640871db2cda6c5a1d82c.jpg",
      },
      vao: {
        title: "VAO",
        description:
          "Specialized coaching for Village Administrative Officer examination.",
        overview:
          "Our VAO coaching program is tailored to prepare candidates for the Village Administrative Officer examination. The program covers all aspects of rural administration, land survey basics, and revenue department knowledge. We provide practical insights and focus on areas crucial for the VAO exam, including mock interviews for personality assessment.",
        syllabus: [
          "General Tamil",
          "General English",
          "Mathematics",
          "General Science",
          "Rural Development and Local Administration",
          "Land Survey Basics",
        ],
        eligibility:
          "10th pass from recognized board. Candidates must meet the prescribed age and physical standards.",
        programDetails: {
          duration: "7 Months",
          courseFee: "₹28,000",
          batchTimings: [
            "Morning: 9:00 AM - 12:00 PM",
            "Evening: 6:00 PM - 9:00 PM",
          ],
          batchSize: "30-40 students",
        },
        faculty: [
          {
            name: "Mr. Senthil Kumar",
            qualification: "Former VAO with 10+ years of field experience",
            experience: "5+ years of teaching experience",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/46/c5/ed/46c5ed9b1df5159a53f85439f49c6855.jpg",
      },
    },
    police: {
      "sub-inspector": {
        title: "Sub-Inspector (SI) Exam",
        description:
          "Comprehensive coaching for Police Sub-Inspector recruitment examinations.",
        overview:
          "Our SI Exam coaching program is designed to prepare candidates for both written examination and physical tests. The program includes regular mock tests, physical training, and interview preparation. We provide a holistic approach to ensure candidates are physically and mentally ready for the demanding recruitment process.",
        syllabus: [
          "General Knowledge and Current Affairs",
          "Reasoning and Mental Ability",
          "Quantitative Aptitude",
          "Language Proficiency",
          "Physical Training",
          "Interview Preparation",
        ],
        eligibility:
          "Graduates from any recognized university with required physical standards. Detailed height, chest, and vision requirements will be provided during admission.",
        programDetails: {
          duration: "8 Months",
          courseFee: "₹38,000",
          batchTimings: [
            "Morning: 7:00 AM - 11:00 AM (for physical training and theory)",
            "Evening: 5:00 PM - 8:00 PM (theory)",
          ],
          batchSize: "25-35 students",
        },
        faculty: [
          {
            name: "Mr. Rajesh Kannan",
            qualification: "Former Police Officer",
            experience:
              "12+ years of experience in police recruitment coaching",
            image: "/placeholder.svg?height=100&width=100",
          },
          {
            name: "Ms. Meena Kumari",
            qualification: "Physical Training Expert",
            experience: "8+ years of experience in physical training",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/b3/0d/98/b30d9847795cf09139e1d1af319f1fd3.jpg",
      },
      "police-constable": {
        title: "Police Constable Recruitment",
        description:
          "Focused coaching for Police Constable recruitment examinations.",
        overview:
          "Our Police Constable coaching program is designed to prepare candidates for both written examination and physical tests. The program includes basic to advanced preparation, physical fitness training, and regular mock tests. We ensure that candidates are equipped with the knowledge and stamina required to clear the examination and physical assessment.",
        syllabus: [
          "General Knowledge",
          "Reasoning",
          "Arithmetic",
          "Language Proficiency",
          "Physical Training",
        ],
        eligibility:
          "10th/12th pass from recognized board with required physical standards. Specific physical measurements and age criteria apply.",
        programDetails: {
          duration: "6 Months",
          courseFee: "₹28,000",
          batchTimings: [
            "Morning: 7:30 AM - 10:30 AM (for physical training and theory)",
            "Evening: 6:00 PM - 9:00 PM (theory)",
          ],
          batchSize: "30-40 students",
        },
        faculty: [
          {
            name: "Mr. Vijay Kumar",
            qualification: "Former Police Constable",
            experience:
              "10+ years of experience in police recruitment coaching",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/5a/e1/cb/5ae1cbcc0c88460d8abcf670bc879384.jpg",
      },
    },
    banking: {
      ibps: {
        title: "IBPS PO & Clerk",
        description:
          "Comprehensive coaching for IBPS Probationary Officer and Clerk examinations.",
        overview:
          "Our IBPS coaching program is designed to prepare candidates for various banking examinations conducted by the Institute of Banking Personnel Selection. The program covers all aspects of the examination including prelims, mains, and interview preparation. We provide in-depth analysis of previous year papers and offer strategies for time management and accuracy.",
        syllabus: [
          "Reasoning Ability",
          "Quantitative Aptitude",
          "English Language",
          "General Awareness with special reference to Banking Industry",
          "Computer Knowledge",
        ],
        eligibility:
          "Graduates from any recognized university. Age limits and nationality requirements are as per IBPS notification.",
        programDetails: {
          duration: "8 Months",
          courseFee: "₹32,000",
          batchTimings: [
            "Morning: 9:00 AM - 12:00 PM",
            "Evening: 5:00 PM - 8:00 PM",
          ],
          batchSize: "40-50 students",
        },
        faculty: [
          {
            name: "Mr. Arun Kumar",
            qualification: "Former Bank Manager",
            experience: "15+ years of experience in banking sector",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/5a/e1/cb/5ae1cbcc0c88460d8abcf670bc879384.jpg",
      },
      sbi: {
        title: "SBI PO & Clerk",
        description:
          "Specialized coaching for State Bank of India PO and Clerk examinations.",
        overview:
          "Our SBI coaching program is tailored to prepare candidates for various examinations conducted by the State Bank of India. The program includes focused preparation, previous year papers analysis, and group discussion practice. We aim to equip students with the necessary skills to excel in one of the most competitive banking exams.",
        syllabus: [
          "Reasoning Ability",
          "Quantitative Aptitude",
          "English Language",
          "General Awareness",
          "Computer Knowledge",
          "Descriptive Paper (for PO)",
        ],
        eligibility:
          "Graduates from any recognized university. Specific age criteria and educational qualifications apply as per SBI guidelines.",
        programDetails: {
          duration: "9 Months",
          courseFee: "₹38,000",
          batchTimings: [
            "Morning: 9:30 AM - 1:30 PM",
            "Evening: 6:00 PM - 9:00 PM",
          ],
          batchSize: "35-45 students",
        },
        faculty: [
          {
            name: "Ms. Preethi Sharma",
            qualification: "MBA in Finance",
            experience: "10+ years of experience in banking exam coaching",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/d0/59/4a/d0594a4c7b89ffa97ec910c703f7d634.jpg",
      },
    },
    other: {
      railways: {
        title: "Railways Recruitment",
        description:
          "Comprehensive coaching for various Railway recruitment examinations.",
        overview:
          "Our Railways Recruitment coaching program is designed to prepare candidates for various examinations conducted by the Railway Recruitment Board. The program covers both technical and non-technical aspects of the examination. We provide up-to-date study materials and mock tests that simulate the actual exam environment.",
        syllabus: [
          "General Awareness",
          "Arithmetic",
          "General Intelligence and Reasoning",
          "Technical Subjects (for technical posts)",
          "General Science",
        ],
        eligibility:
          "Varies based on position - from 10th pass to Engineering graduates. Candidates must refer to the specific railway recruitment notification for detailed eligibility criteria.",
        programDetails: {
          duration: "7 Months",
          courseFee: "₹29,000",
          batchTimings: [
            "Morning: 10:00 AM - 1:00 PM",
            "Evening: 5:00 PM - 8:00 PM",
          ],
          batchSize: "40-50 students",
        },
        faculty: [
          {
            name: "Mr. Ganesh Iyer",
            qualification: "B.Tech in Mechanical Engineering",
            experience: "8+ years of experience in technical coaching",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/d0/59/4a/d0594a4c7b89ffa97ec910c703f7d634.jpg",
      },
      ssc: {
        title: "SSC Exams",
        description:
          "Focused coaching for Staff Selection Commission examinations.",
        overview:
          "Our SSC coaching program is designed to prepare candidates for various examinations conducted by the Staff Selection Commission. The program includes complete syllabus coverage, tier-wise preparation, and interview coaching. We aim to help students secure positions in various government ministries, departments, and organizations.",
        syllabus: [
          "General Intelligence and Reasoning",
          "General Awareness",
          "Quantitative Aptitude",
          "English Comprehension",
          "Computer Proficiency (for certain posts)",
        ],
        eligibility:
          "Graduates from any recognized university for most posts. Specific eligibility criteria may vary for different SSC examinations (e.g., CGL, CHSL, MTS).",
        programDetails: {
          duration: "10 Months",
          courseFee: "₹37,000",
          batchTimings: [
            "Morning: 9:30 AM - 12:30 PM",
            "Evening: 5:30 PM - 8:30 PM",
          ],
          batchSize: "35-45 students",
        },
        faculty: [
          {
            name: "Ms. Sneha Lakshmi",
            qualification: "M.A. in English",
            experience: "12+ years of experience in competitive exam coaching",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/92/e0/76/92e07603f43eff97af0414a41dda8e3c.jpg",
      },
    },
    school: {
      "10th-standard": {
        title: "10th Standard",
        description:
          "Comprehensive tuition for 10th standard students across all boards.",
        overview:
          "Our 10th standard tuition program is designed to help students excel in their board examinations. The program covers all subjects with special emphasis on core subjects like Mathematics, Science, and Languages. We provide regular assessments, doubt clearing sessions, and revision classes to ensure students achieve high scores.",
        syllabus: [
          "Mathematics",
          "Science (Physics, Chemistry, Biology)",
          "Social Science",
          "Languages (Tamil, English)",
          "Optional subjects as per board",
        ],
        eligibility:
          "Students enrolled in 10th standard in any recognized board (CBSE, State Board, ICSE, etc.).",
        programDetails: {
          duration: "12 Months",
          courseFee: "₹20,000",
          batchTimings: [
            "Weekdays: 4:00 PM - 7:00 PM",
            "Weekends: 10:00 AM - 1:00 PM",
          ],
          batchSize: "20-25 students",
        },
        faculty: [
          {
            name: "Mr. Arjun Menon",
            qualification: "M.Sc. in Physics",
            experience: "15+ years of teaching experience",
            image: "/placeholder.svg?height=100&width=100",
          },
          {
            name: "Ms. Kavitha Rajan",
            qualification: "M.A. in English Literature",
            experience: "10+ years of teaching experience",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/f5/1d/f8/f51df8c6a4f7f8657acabcf8ba5275fe.jpg",
      },
      "11th-standard": {
        title: "11th Standard",
        description:
          "Specialized tuition for 11th standard students with focus on foundation building.",
        overview:
          "Our 11th standard tuition program is designed to build a strong foundation for higher studies. The program covers all subjects with special emphasis on core subjects as per the chosen stream (Science, Commerce, or Arts). We focus on conceptual clarity and problem-solving skills to prepare students for both school exams and future competitive examinations.",
        syllabus: [
          "Science Stream: Physics, Chemistry, Biology/Mathematics",
          "Commerce Stream: Accountancy, Business Studies, Economics, Mathematics",
          "Arts Stream: History, Geography, Political Science, Economics",
          "Languages (Tamil, English)",
        ],
        eligibility:
          "Students enrolled in 11th standard in any recognized board (CBSE, State Board, ICSE, etc.).",
        programDetails: {
          duration: "12 Months",
          courseFee: "₹22,000",
          batchTimings: [
            "Weekdays: 4:30 PM - 7:30 PM",
            "Weekends: 9:00 AM - 12:00 PM",
          ],
          batchSize: "20-25 students",
        },
        faculty: [
          {
            name: "Dr. Anand Kumar",
            qualification: "Ph.D. in Chemistry",
            experience: "18+ years of teaching experience",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/97/be/8e/97be8e7465e6b6e4c2a9f7cff369ac5a.jpg",
      },
      "12th-standard": {
        title: "12th Standard",
        description:
          "Intensive coaching for 12th standard students with focus on board exams and entrance preparations.",
        overview:
          "Our 12th standard tuition program is designed to help students excel in their board examinations and prepare for various entrance examinations. The program includes intensive coaching, regular mock tests, and performance analysis. We aim to provide a comprehensive learning environment that fosters academic excellence and competitive readiness.",
        syllabus: [
          "Science Stream: Physics, Chemistry, Biology/Mathematics",
          "Commerce Stream: Accountancy, Business Studies, Economics, Mathematics",
          "Arts Stream: History, Geography, Political Science, Economics",
          "Languages (Tamil, English)",
          "Entrance Exam Preparation (NEET, JEE, etc. for Science stream)",
        ],
        eligibility:
          "Students enrolled in 12th standard in any recognized board (CBSE, State Board, ICSE, etc.).",
        programDetails: {
          duration: "12 Months",
          courseFee: "₹25,000",
          batchTimings: [
            "Weekdays: 5:00 PM - 8:00 PM",
            "Weekends: 9:00 AM - 1:00 PM",
          ],
          batchSize: "20-25 students",
        },
        faculty: [
          {
            name: "Mr. Rahul Krishnan",
            qualification: "M.Sc. in Mathematics",
            experience: "15+ years of teaching experience",
            image: "/placeholder.svg?height=100&width=100",
          },
          {
            name: "Dr. Divya Prakash",
            qualification: "MBBS, MD",
            experience: "8+ years of experience in NEET coaching",
            image: "/placeholder.svg?height=100&width=100",
          },
        ],
        image:
          "https://i.pinimg.com/736x/03/bb/85/03bb85264c56746a55deae99ce322fc7.jpg",
      },
    },
  };
  const categoryNames = {
    tnpsc: "TNPSC Exams",
    police: "Police Exams",
    banking: "Banking Exams",
    other: "Other Exams",
    school: "School Tuition",
  };

  const { category, examId } = useParams();

  if (!courseDetails[category] || !courseDetails[category][examId]) {
    return <div>Course not found</div>;
  }

  const course = courseDetails[category][examId];

  return (
    <main className="flex-1 overflow-hidden">
      {/* Hero Section */}
      <section className="bg-blue-300 text-white py-5">
        <Container>
          <div className="text-start">
            <div
              className="d-flex align-items-center text-blue-100 mb-2"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <RouterLink
                to="/courses"
                className="text-white text-decoration-none me-2"
              >
                Courses
              </RouterLink>
              <ChevronRight size={16} className="mx-1" />

              <RouterLink
                to={`/courses/${category}`}
                className="text-white text-decoration-none mx-2"
              >
                {categoryNames[category]}
              </RouterLink>

              <ChevronRight size={16} className="mx-1" />
              <span>{course.title}</span>
            </div>

            <h1
              className="display-5 fw-bold"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              {course.title}
            </h1>

            <p
              className="mt-3 text-light"
              style={{ maxWidth: "800px" }}
              data-aos="fade-left"
              data-aos-duration="800"
            >
              {course.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Course Details Section */}
      {/* <section className="py-5">
        <Container>
          <Row>
            <Col lg={8} className="mb-4">
              <h2 className="text-primary mb-4">Overview</h2>
              <div
                className="position-relative rounded overflow-hidden mb-4"
                style={{ height: "300px" }}
              >
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
              <p className="text-muted">{course.overview}</p>

              <h2 className="text-primary mt-5 mb-4">Syllabus</h2>
              <Card className="shadow-sm border-0 mb-4">
                <Card.Body>
                  <ul className="list-unstyled">
                    {course.syllabus.map((item, index) => (
                      <li key={index} className="d-flex align-items-start mb-2">
                        <ChevronRight
                          size={20}
                          className="text-primary me-2 mt-1"
                        />
                        <span className="text-muted">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card.Body>
              </Card>

              <h2 className="text-primary mt-5 mb-4">Eligibility</h2>
              <Card className="shadow-sm border-0 mb-4">
                <Card.Body>
                  <p className="text-muted">{course.eligibility}</p>
                </Card.Body>
              </Card>

              <h2 className="text-primary mt-5 mb-4">Faculty</h2>
              <Row>
                {course.faculty.map((member, index) => (
                  <Col md={6} key={index} className="mb-4">
                    <Card className="shadow-sm border-0">
                      <Card.Body className="d-flex">
                        <div
                          className="rounded-circle overflow-hidden me-3 flex-shrink-0"
                          style={{ width: 80, height: 80 }}
                        >
                          <img
                            src={member.image || "/placeholder.svg"}
                            alt={member.name}
                            className="w-100 h-100 object-fit-cover"
                          />
                        </div>
                        <div>
                          <h5>{member.name}</h5>
                          <p className="text-primary mb-1">
                            {member.qualification}
                          </p>
                          <p className="text-muted small mb-0">
                            {member.experience}
                          </p>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Col>

            
            <Col lg={4}>
              <div>
                <Card className="shadow-sm border-0 mb-4">
                  <Card.Body>
                    <h4 className="text-primary mb-3">
                      Interested in this course?
                    </h4>
                    <p className="text-muted mb-4">
                      Fill out the enquiry form and our counselors will get back
                      to you with more details.
                    </p>
                    <Button className="w-100 mb-3">Enquire Now</Button>
                    <p className="text-center text-muted small">
                      Or call us at{" "}
                      <span className="fw-semibold">+91 98765 43210</span>
                    </p>
                  </Card.Body>
                </Card>
                <div className="text-start">
                  <RouterLink
                    to="/courses"
                    className="text-primary d-inline-flex align-items-center"
                  >
                    <ArrowLeft size={16} className="me-2" /> Back to Courses
                  </RouterLink>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section> */}
      {/* <section className="py-5">
        <Container>
          <Row>
            <Col lg={8}>
              <Tabs
                defaultActiveKey="overview"
                id="course-tabs"
                className="custom-tabs mb-4"
                justify
              >
                <Tab eventKey="overview" title="Overview">
                  <h4 className="fw-bold mb-3">Course Overview</h4>
                  <p className="text-muted">{course.overview}</p>
                </Tab>

                <Tab eventKey="syllabus" title="Syllabus">
                  <h4 className="fw-bold mb-3">Syllabus</h4>
                  <Card className="shadow-sm border-0 mb-4">
                    <Card.Body>
                      <ul className="list-unstyled">
                        {course.syllabus.map((item, index) => (
                          <li
                            key={index}
                            className="d-flex align-items-start mb-2"
                          >
                            <CheckCircle
                              size={18}
                              className="text-success me-2 mt-1"
                            />
                            <span className="text-muted">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </Card.Body>
                  </Card>
                </Tab>

                <Tab eventKey="eligibility" title="Eligibility">
                  <h4 className="fw-bold mb-3">Eligibility</h4>
                  <p className="text-muted">{course.eligibility}</p>
                </Tab>

                <Tab eventKey="faculty" title="Faculty">
                  <h4 className="fw-bold mb-3">Faculty</h4>
                  <Row>
                    {course.faculty.map((member, index) => (
                      <Col md={6} key={index} className="mb-4">
                        <Card className="shadow-sm border-0">
                          <Card.Body className="d-flex">
                            <div
                              className="rounded-circle overflow-hidden me-3 flex-shrink-0"
                              style={{ width: 70, height: 70 }}
                            >
                              <img
                                src={member.image || "/placeholder.svg"}
                                alt={member.name}
                                className="w-100 h-100 object-fit-cover"
                              />
                            </div>
                            <div>
                              <h6 className="mb-1">{member.name}</h6>
                              <p className="text-primary mb-1">
                                {member.qualification}
                              </p>
                              <p className="text-muted small mb-0">
                                {member.experience}
                              </p>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </Tab>
              </Tabs>
            </Col>

            <Col lg={4}>
              <Card className="shadow-sm border-0 mb-4">
                <Card.Body>
                  <h4 className="text-primary mb-3">
                    Interested in this course?
                  </h4>
                  <p className="text-muted mb-4">
                    Fill out the enquiry form and our counselors will get back
                    to you.
                  </p>
                  <Button className="w-100 mb-3">Enquire Now</Button>
                  <p className="text-center text-muted small">
                    Or call us at{" "}
                    <span className="fw-semibold">+91 98765 43210</span>
                  </p>
                </Card.Body>
              </Card>
              <div className="text-start">
                <RouterLink
                  to="/courses"
                  className="text-primary d-inline-flex align-items-center"
                >
                  <ArrowLeft size={16} className="me-2" /> Back to Courses
                </RouterLink>
              </div>
            </Col>
          </Row>
        </Container>
      </section> */}
      {/* <section className="py-5">
        <Container>
          <Row>
            <Col lg={8}>
              <Tabs
                defaultActiveKey="overview"
                id="course-tabs"
                className="custom-tabs mb-4"
                justify
              >
                <Tab eventKey="overview" title="Overview">
                  <h4 className="fw-bold mb-3">Course Overview</h4>
                  <p className="text-muted">{course.overview}</p>

                
                  <Card className="shadow-sm border-0 mt-4">
                    <Card.Body>
                      <Row className="gy-3">
                        <Col md={6} className="d-flex align-items-start">
                          <Clock className="text-primary me-3 mt-1" size={20} />
                          <div>
                            <strong>Duration:</strong>
                            <p className="mb-0 text-muted">
                              {course.programDetails.duration}
                            </p>
                          </div>
                        </Col>

                        <Col md={6} className="d-flex align-items-start">
                          <IndianRupee
                            className="text-primary me-3 mt-1"
                            size={20}
                          />
                          <div>
                            <strong>Course Fee:</strong>
                            <p className="mb-0 text-muted">
                              {course.programDetails.courseFee}
                            </p>
                          </div>
                        </Col>

                        <Col md={6} className="d-flex align-items-start">
                          <Calendar
                            className="text-primary me-3 mt-1"
                            size={20}
                          />
                          <div>
                            <strong>Batch Timings:</strong>
                            <ul className="mb-0 ps-3 text-muted">
                              {course.programDetails.batchTimings.map(
                                (time, index) => (
                                  <li key={index}>{time}</li>
                                )
                              )}
                            </ul>
                          </div>
                        </Col>

                        <Col md={6} className="d-flex align-items-start">
                          <Users className="text-primary me-3 mt-1" size={20} />
                          <div>
                            <strong>Batch Size:</strong>
                            <p className="mb-0 text-muted">
                              {course.programDetails.batchSize}
                            </p>
                          </div>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                </Tab>

                <Tab eventKey="syllabus" title="Syllabus">
                  <h4 className="fw-bold mb-3">Syllabus</h4>
                  <Card className="shadow-sm border-0 mb-4">
                    <Card.Body>
                      <ul className="list-unstyled">
                        {course.syllabus.map((item, index) => (
                          <li
                            key={index}
                            className="d-flex align-items-start mb-2"
                          >
                            <CheckCircle
                              size={18}
                              className="text-success me-2 mt-1"
                            />
                            <span className="text-muted">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </Card.Body>
                  </Card>
                </Tab>

                <Tab eventKey="eligibility" title="Eligibility">
                  <h4 className="fw-bold mb-3">Eligibility</h4>
                  <p className="text-muted">{course.eligibility}</p>
                </Tab>

                <Tab eventKey="faculty" title="Faculty">
                  <h4 className="fw-bold mb-3">Faculty</h4>
                  <Row>
                    {course.faculty.map((member, index) => (
                      <Col md={6} key={index} className="mb-4">
                        <Card className="shadow-sm border-0">
                          <Card.Body className="d-flex">
                            <div
                              className="rounded-circle overflow-hidden me-3 flex-shrink-0"
                              style={{ width: 70, height: 70 }}
                            >
                              <img
                                src={member.image || "/placeholder.svg"}
                                alt={member.name}
                                className="w-100 h-100 object-fit-cover"
                              />
                            </div>
                            <div>
                              <h6 className="mb-1">{member.name}</h6>
                              <p className="text-primary mb-1">
                                {member.qualification}
                              </p>
                              <p className="text-muted small mb-0">
                                {member.experience}
                              </p>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </Tab>
              </Tabs>
            </Col>
          </Row>
        </Container>
      </section> */}

      <section className="py-5">
        <Container>
          <Row>
            <Col lg={8}>
              <Tabs
                defaultActiveKey="overview"
                id="course-tabs"
                className="custom-tabs mb-4"
                justify
                data-aos="fade-right"
                data-aos-duration="800"
              >
                <Tab eventKey="overview" title="Overview">
                  <h4 className="fw-bold mb-3">Course Overview</h4>
                  <p className="text-muted">{course.overview}</p>

                  <Row className="gy-4 mt-4">
                    {/* Duration */}
                    <Col xs={12} md={6}>
                      <Card className="shadow-sm border-0 h-100">
                        <Card.Body className="d-flex align-items-start">
                          <Clock className="text-primary me-3 mt-1" size={20} />
                          <div>
                            <strong>Duration:</strong>
                            <p className="mb-0 text-muted">
                              {course.programDetails.duration}
                            </p>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>

                    {/* Course Fee */}
                    <Col xs={12} md={6}>
                      <Card className="shadow-sm border-0 h-100">
                        <Card.Body className="d-flex align-items-start">
                          <IndianRupee
                            className="text-primary me-3 mt-1"
                            size={20}
                          />
                          <div>
                            <strong>Course Fee:</strong>
                            <p className="mb-0 text-muted">
                              {course.programDetails.courseFee}
                            </p>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>

                    {/* Batch Timings */}
                    <Col xs={12} md={6}>
                      <Card className="shadow-sm border-0 h-100">
                        <Card.Body className="d-flex align-items-start">
                          <Calendar
                            className="text-primary me-3 mt-1"
                            size={20}
                          />
                          <div>
                            <strong>Batch Timings:</strong>
                            <ul className="mb-0 text-muted">
                              {course.programDetails.batchTimings.map(
                                (time, index) => (
                                  <li key={index}>{time}</li>
                                )
                              )}
                            </ul>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>

                    {/* Batch Size */}
                    <Col xs={12} md={6}>
                      <Card className="shadow-sm border-0 h-100">
                        <Card.Body className="d-flex align-items-start">
                          <Users className="text-primary me-3 mt-1" size={20} />
                          <div>
                            <strong>Batch Size:</strong>
                            <p className="mb-0 text-muted">
                              {course.programDetails.batchSize}
                            </p>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>
                </Tab>

                <Tab eventKey="syllabus" title="Syllabus">
                  <h4 className="fw-bold mb-3">Syllabus</h4>
                  <Card className="shadow-sm border-0 mb-4">
                    <Card.Body>
                      <ul className="list-unstyled">
                        {course.syllabus.map((item, index) => (
                          <li
                            key={index}
                            className="d-flex align-items-start mb-2"
                          >
                            <CheckCircle
                              size={18}
                              className="text-success me-2 mt-1"
                            />
                            <span className="text-muted">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </Card.Body>
                  </Card>
                </Tab>

                <Tab eventKey="eligibility" title="Eligibility">
                  <h4 className="fw-bold mb-3">Eligibility</h4>
                  <p className="text-muted">{course.eligibility}</p>
                </Tab>

                <Tab eventKey="faculty" title="Faculty">
                  <h4 className="fw-bold mb-3">Faculty</h4>
                  <Row>
                    {course.faculty.map((member, index) => (
                      <Col md={6} key={index} className="mb-4">
                        <Card className="shadow-sm border-0">
                          <Card.Body className="d-flex">
                            <div
                              className="rounded-circle overflow-hidden me-3 flex-shrink-0"
                              style={{ width: 70, height: 70 }}
                            >
                              <img
                                src={member.image || "/placeholder.svg"}
                                alt={member.name}
                                className="w-100 h-100 object-fit-cover"
                              />
                            </div>
                            <div>
                              <h6 className="mb-1">{member.name}</h6>
                              <p className="text-primary mb-1">
                                {member.qualification}
                              </p>
                              <p className="text-muted small mb-0">
                                {member.experience}
                              </p>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </Tab>
              </Tabs>
            </Col>

            <Col lg={4}>
              <div>
                <Card className="shadow-sm border-0 mb-4">
                  <Card.Body>
                    <h4 className="text-primary mb-3">
                      Interested in this course?
                    </h4>
                    <p className="text-muted mb-4">
                      Fill out the enquiry form and our counselors will get back
                      to you with more details.
                    </p>
                    <Button className="w-100 mb-3">Enquire Now</Button>
                    <p className="text-center text-muted small">
                      Or call us at{" "}
                      <span className="fw-semibold">+91 98765 43210</span>
                    </p>
                  </Card.Body>
                </Card>
                <div className="text-start">
                  <RouterLink
                    to="/courses"
                    className="text-primary d-inline-flex align-items-center"
                  >
                    <ArrowLeft size={16} className="me-2" /> Back to Courses
                  </RouterLink>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Related Courses Section */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-primary mb-4">Other Courses You May Like</h2>
          <Row>
            {Object.entries(courseDetails[category])
              .filter(([id]) => id !== examId)
              .slice(0, 3)
              .map(([id, relatedCourse]) => (
                <Col md={4} key={id} className="mb-4">
                  {/* <Card className="shadow-sm border-0 overflow-hidden h-100">
                    <div
                      className="position-relative"
                      style={{ height: "160px" }}
                    >
                      <img
                        src={relatedCourse.image}
                        alt={relatedCourse.title}
                        className="w-100 h-100 object-fit-cover"
                      />
                      <div className="position-absolute bottom-0 w-100 text-white bg-dark bg-opacity-50 p-2">
                        <h5 className="mb-0">{relatedCourse.title}</h5>
                      </div>
                    </div>
                    <Card.Body>
                      <p className="text-muted small mb-3">
                        {relatedCourse.description}
                      </p>
                      <RouterLink to={`/courses/${category}/${id}`}>
                        <Button variant="outline-primary" className="w-100">
                          View Details
                        </Button>
                      </RouterLink>
                    </Card.Body>
                  </Card> */}
                  <Card className="shadow-sm border-0 overflow-hidden h-100">
                    {/* <div
                      className="d-flex justify-content-center align-items-center text-white"
                      style={{ height: "160px", backgroundColor: "#6c757d" }} // Bootstrap gray 600
                    >
                      <h5 className="mb-0 text-center">
                        {relatedCourse.title}
                      </h5>
                    </div> */}
                    <div
                      className="position-relative"
                      style={{
                        height: 192,
                        backgroundColor: "#1e40af" /* blue-700 */,
                      }}
                    >
                      {/* Background Image */}
                      <img
                        src={relatedCourse.image}
                        alt={relatedCourse.title}
                        style={{
                          objectFit: "cover",
                          width: "100%",
                          height: "100%",
                        }}
                      />
                      {/* Dark Overlay */}
                      <div
                        className="position-absolute top-0 start-0 w-100 h-100"
                        style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
                      ></div>
                      {/* Centered Text */}
                      <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center">
                        <h5 className="text-white fw-bold text-center m-0 px-2">
                          {relatedCourse.title}
                        </h5>
                      </div>
                    </div>

                    <Card.Body>
                      <p className="text-muted small mb-3">
                        {relatedCourse.description}
                      </p>
                      <RouterLink to={`/courses/${category}/${id}`}>
                        <Button variant="outline-primary" className="w-100">
                          View Details
                        </Button>
                      </RouterLink>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
          </Row>
        </Container>
      </section>
    </main>
  );
}
