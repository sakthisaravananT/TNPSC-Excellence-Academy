// import { useState, useEffect } from "react";
// import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

// const testimonials = [
//   {
//     id: 1,
//     name: "Priya Raman",
//     role: "TNPSC Group I Officer",
//     content:
//       "Excellence Academy's structured approach and mock interviews were crucial for my success in the TNPSC Group I examination. The faculty's guidance and support throughout my preparation journey was invaluable.",
//     image: "/placeholder.svg?height=100&width=100",
//   },
//   {
//     id: 2,
//     name: "Rajesh Kannan",
//     role: "Police Sub-Inspector",
//     content:
//       "The comprehensive coaching program at Excellence Academy helped me crack the SI examination. The physical training along with academic preparation gave me an edge over other candidates.",
//     image: "/placeholder.svg?height=100&width=100",
//   },
//   {
//     id: 3,
//     name: "Arun Kumar",
//     role: "Bank PO",
//     content:
//       "Excellence Academy's banking awareness sessions and mock interviews were crucial for my selection as a Probationary Officer. The faculty's expertise in banking exams is unmatched.",
//     image: "/placeholder.svg?height=100&width=100",
//   },
//   {
//     id: 4,
//     name: "Kavitha Rajan",
//     role: "State Rank Holder",
//     content:
//       "The personalized attention and regular tests at Excellence Academy helped me secure a state rank in the 12th board examination. I'm grateful to all the teachers for their support.",
//     image: "/placeholder.svg?height=100&width=100",
//   },
// ];

// export default function TestimonialSlider() {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [autoplay, setAutoplay] = useState(true);

//   const nextSlide = () => {
//     setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
//   };

//   const prevSlide = () => {
//     setCurrentIndex(
//       (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
//     );
//   };

//   useEffect(() => {
//     if (!autoplay) return;
//     const interval = setInterval(() => {
//       nextSlide();
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [autoplay, currentIndex]);

//   return (
//     <section className="py-16 bg-slate-50">
//       <div className="container mx-auto px-4 md:px-6">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-bold mb-4">
//             What Our Students Say
//           </h2>
//           <p className="text-slate-600 max-w-[800px] mx-auto">
//             Hear from our successful students about their experience with
//             Excellence Academy.
//           </p>
//         </div>

//         <div className="relative max-w-4xl mx-auto">
//           <div className="bg-white shadow-md rounded-lg overflow-hidden">
//             <div className="p-6 md:p-12 flex flex-col md:flex-row items-center gap-6 md:gap-12">
//               <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden flex-shrink-0">
//                 <img
//                   src={testimonials[currentIndex].image}
//                   alt={testimonials[currentIndex].name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <div className="flex-1">
//                 <div className="text-blue-600 mb-4">
//                   <Quote className="w-8 h-8 opacity-50" />
//                 </div>
//                 <p className="text-slate-700 italic mb-6">
//                   {testimonials[currentIndex].content}
//                 </p>
//                 <div>
//                   <h3 className="text-lg font-semibold">
//                     {testimonials[currentIndex].name}
//                   </h3>
//                   <p className="text-blue-600">
//                     {testimonials[currentIndex].role}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Dots */}
//           <div className="flex justify-center mt-6 space-x-2">
//             {testimonials.map((_, index) => (
//               <button
//                 key={index}
//                 className={`w-3 h-3 rounded-full transition-colors ${
//                   index === currentIndex ? "bg-blue-600" : "bg-slate-300"
//                 }`}
//                 onClick={() => {
//                   setCurrentIndex(index);
//                   setAutoplay(false);
//                 }}
//                 aria-label={`Go to testimonial ${index + 1}`}
//               />
//             ))}
//           </div>

//           {/* Left Arrow */}
//           <button
//             className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 bg-white p-2 rounded-full shadow-md hidden md:flex"
//             onClick={() => {
//               prevSlide();
//               setAutoplay(false);
//             }}
//             aria-label="Previous testimonial"
//           >
//             <ChevronLeft className="h-4 w-4" />
//           </button>

//           {/* Right Arrow */}
//           <button
//             className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 bg-white p-2 rounded-full shadow-md hidden md:flex"
//             onClick={() => {
//               nextSlide();
//               setAutoplay(false);
//             }}
//             aria-label="Next testimonial"
//           >
//             <ChevronRight className="h-4 w-4" />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useState, useEffect } from "react";
// import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya Raman",
    role: "TNPSC Group I Officer",
    content:
      "Excellence Academy's structured approach and mock interviews were crucial for my success in the TNPSC Group I examination. The faculty's guidance and support throughout my preparation journey was invaluable.",
    image:
      "https://themarketingcrowd.ie/wp-content/uploads/2017/01/Round-Profile-Pic.png",
  },
  {
    id: 2,
    name: "Rajesh Kannan",
    role: "Police Sub-Inspector",
    content:
      "The comprehensive coaching program at Excellence Academy helped me crack the SI examination. The physical training along with academic preparation gave me an edge over other candidates.",
    image:
      "https://www.pngitem.com/pimgs/m/404-4042710_circle-profile-picture-png-transparent-png.png",
  },
  {
    id: 3,
    name: "Arun Kumar",
    role: "Bank PO",
    content:
      "Excellence Academy's banking awareness sessions and mock interviews were crucial for my selection as a Probationary Officer. The faculty's expertise in banking exams is unmatched.",
    image:
      "https://marketplace.canva.com/EAFXS8-cvyQ/1/0/1600w/canva-brown-and-light-brown%2C-circle-framed-instagram-profile-picture-2PE9qJLmPac.jpg",
  },
  {
    id: 4,
    name: "Kavitha Rajan",
    role: "State Rank Holder",
    content:
      "The personalized attention and regular tests at Excellence Academy helped me secure a state rank in the 12th board examination. I'm grateful to all the teachers for their support.",
    image:
      "https://themarketingcrowd.ie/wp-content/uploads/2017/01/Round-Profile-Pic.png",
  },
];

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [autoplay, currentIndex]);

  return (
    // <section
    //   className="py-16 bg-slate-50"
    //   style={{ backgroundColor: "#eaf6ff" }}
    // >
    //   <div className="container mx-auto px-4 md:px-6">
    //     <div className="text-center mb-12">
    //       <h2 className="text-3xl md:text-4xl font-bold mb-4">
    //         What Our Students Say
    //       </h2>
    //       <p className="text-slate-600 max-w-[800px] mx-auto">
    //         Hear from our successful students about their experience with
    //         Excellence Academy.
    //       </p>
    //     </div>

    //     <div className="relative max-w-4xl mx-auto">
    //       {/* Card */}
    //       <div className="bg-white rounded-lg shadow-md p-6 md:p-12 transition-all duration-300">
    //         <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
    //           {/* Image */}
    //           <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden flex-shrink-0">
    //             <img
    //               src={testimonials[currentIndex].image}
    //               alt={testimonials[currentIndex].name}
    //               fill
    //               className="object-cover"
    //             />
    //           </div>

    //           {/* Content */}
    //           <div className="flex-1">
    //             <div className="mb-4 text-blue-600">
    //               <Quote className="w-8 h-8 opacity-50" />
    //             </div>
    //             <p className="text-slate-700 italic mb-6">
    //               {testimonials[currentIndex].content}
    //             </p>
    //             <div>
    //               <h3 className="text-lg font-semibold">
    //                 {testimonials[currentIndex].name}
    //               </h3>
    //               <p className="text-blue-600">
    //                 {testimonials[currentIndex].role}
    //               </p>
    //             </div>
    //           </div>
    //         </div>
    //       </div>

    //       {/* Dots */}
    //       <div className="flex justify-center mt-6 space-x-2">
    //         {testimonials.map((_, index) => (
    //           <button
    //             key={index}
    //             className={`w-3 h-3 rounded-full ${
    //               index === currentIndex ? "bg-blue-600" : "bg-slate-300"
    //             }`}
    //             onClick={() => {
    //               setCurrentIndex(index);
    //               setAutoplay(false);
    //             }}
    //             aria-label={`Go to testimonial ${index + 1}`}
    //           />
    //         ))}
    //       </div>

    //       {/* Prev Button */}
    //       <button
    //         onClick={() => {
    //           prevSlide();
    //           setAutoplay(false);
    //         }}
    //         className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 bg-white border border-gray-300 p-2 rounded-full shadow hover:bg-gray-100 hidden md:flex"
    //         aria-label="Previous testimonial"
    //       >
    //         <ChevronLeft className="w-5 h-5 text-gray-700" />
    //       </button>

    //       {/* Next Button */}
    //       <button
    //         onClick={() => {
    //           nextSlide();
    //           setAutoplay(false);
    //         }}
    //         className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 bg-white border border-gray-300 p-2 rounded-full shadow hover:bg-gray-100 hidden md:flex"
    //         aria-label="Next testimonial"
    //       >
    //         <ChevronRight className="w-5 h-5 text-gray-700" />
    //       </button>
    //     </div>
    //   </div>
    // </section>
    <section
      className="py-16 bg-slate-50 overflow-hidden"
      style={{ backgroundColor: "#eaf6ff" }}
      data-aos="fade-up"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div
          className="text-center mb-12"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our Students Say
          </h2>
          <p className="text-slate-600 max-w-[800px] mx-auto">
            Hear from our successful students about their experience with
            Excellence Academy.
          </p>
        </div>

        <div
          className="relative max-w-4xl mx-auto"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          {/* Card */}
          <div className="bg-white rounded-lg shadow-md p-6 md:p-12 transition-all duration-300">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
              {/* Image */}
              <div
                className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden flex-shrink-0"
                data-aos="fade-right"
                data-aos-delay="300"
              >
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1" data-aos="fade-left" data-aos-delay="400">
                <div className="mb-4 text-blue-600">
                  <Quote className="w-8 h-8 opacity-50" />
                </div>
                <p className="text-slate-700 italic mb-6">
                  {testimonials[currentIndex].content}
                </p>
                <div>
                  <h3 className="text-lg font-semibold">
                    {testimonials[currentIndex].name}
                  </h3>
                  <p className="text-blue-600">
                    {testimonials[currentIndex].role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div
            className="flex justify-center mt-6 space-x-2"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex ? "bg-blue-600" : "bg-slate-300"
                }`}
                onClick={() => {
                  setCurrentIndex(index);
                  setAutoplay(false);
                }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Prev Button */}
          <button
            onClick={() => {
              prevSlide();
              setAutoplay(false);
            }}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 bg-white border border-gray-300 p-2 rounded-full shadow hover:bg-gray-100 hidden md:flex"
            aria-label="Previous testimonial"
            data-aos="fade-right"
            data-aos-delay="600"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>

          {/* Next Button */}
          <button
            onClick={() => {
              nextSlide();
              setAutoplay(false);
            }}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 bg-white border border-gray-300 p-2 rounded-full shadow hover:bg-gray-100 hidden md:flex"
            aria-label="Next testimonial"
            data-aos="fade-left"
            data-aos-delay="600"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>
    </section>
  );
}
