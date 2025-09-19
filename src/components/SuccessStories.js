import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "react-bootstrap"; // Import from react-bootstrap

export default function SuccessStories() {
  const stories = [
    {
      name: "Priya Raman",
      exam: "TNPSC Group I",
      position: "Assistant Commissioner",
      image: "/placeholder.svg",
    },
    {
      name: "Rajesh Kannan",
      exam: "Police SI Exam",
      position: "Sub-Inspector",
      image: "/placeholder.svg",
    },
    {
      name: "Arun Kumar",
      exam: "IBPS PO",
      position: "Probationary Officer",
      image: "/placeholder.svg",
    },
  ];

  return (
    <section className="py-16 overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Success Stories
          </h2>
          <p className="text-slate-600 max-w-[800px]">
            Meet our successful students who achieved their dreams with our
            guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story, index) => (
            <div
              key={index}
              className="border-none shadow-md overflow-hidden rounded-md bg-white"
            >
              <div className="h-[200px] w-full overflow-hidden">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-6 px-4 pb-4">
                <h3 className="text-xl font-semibold mb-1">{story.name}</h3>
                <p className="text-blue-700 font-medium mb-1">
                  {story.position}
                </p>
                <p className="text-slate-600 text-sm">{story.exam}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link to="/success-stories">
            <Button variant="primary" className="d-flex align-items-center">
              View All Success Stories <ArrowRight className="ms-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
