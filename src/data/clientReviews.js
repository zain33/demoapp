import khalidImg from "../assets/khalid A.webp";
import muhammadImg from "../assets/Muhammad I.webp";
import fernandoImg from "../assets/fernandoM.webp";
import neil from "../assets/NeilP.webp";

// Owner-provided review text and source links. Preserve attributed wording.
export const clientReviews = [
    {
      id: 1,
      name: "Khalid A.",
      location: "RIYADH, SA",
      avatar:khalidImg,
      rating: 5,
      review:
        "Great work with a great programmer team.",
      link: "https://www.freelancer.com/u/mrprogrmmr?review_context_id=30058830&review_type=project"
    },
    {
      id: 2,
      name: "Mohammad I.",
      location: "AMMAN, JORDAN",
      avatar: muhammadImg,
      rating: 4,
      review:
        "As always, great work. Qllmsoft is my reliable choice for store builds and web application logic.Highly recommended.",
      link: "https://www.freelancer.com/u/mrprogrmmr?review_context_id=10439073&review_type=project"
    },
    {
      id: 3,
      name: "Fernando M.",
      location:"MIRAMAR ,USA",
      avatar: fernandoImg,
      rating: 5,
      review:
        "Very nice developer to work with Qllmsoft consistently delivers a high quality of code and professional results.",
       link: "https://www.freelancer.com/u/mrprogrmmr?review_context_id=5228423&review_type=project"
       
      },
    {
      id: 4,
      name: "Neil P.",
      location: "CARDIFF, UK",
      avatar: neil,
      rating: 4,
      review:
        "Fantastic work. Excellent communication and the end result was perfect.I will continue to use Qllmsoft services.",
      link: "https://www.freelancer.com/u/mrprogrmmr?review_context_id=6964328&review_type=project"
    },
  ];

export const FREELANCER_PROFILE = "https://www.freelancer.com/u/mrprogrmmr";

// Copied word for word from Freelancer screenshots supplied on 2026-12-30.
export const freelancerReviews = {
  attendance: {
    name: "Mohammad",
    country: "Jordan",
    project: "Attendance App Reporting Upgrade",
    quote: "He is professional and delivers exactly what’s required. I want to continue working with him.",
  },
  businessLogic: {
    name: "Khalid",
    country: "Saudi Arabia",
    project: "Project for Zain Ul A.",
    quote: "Very cooperative. He can understand the complete business logic without much effort. I will re-hire again and again and again.",
  },
  mvc: {
    name: "Khalid",
    country: "Saudi Arabia",
    project: "updating and fixing existing project. Asp.net MVC C# -- 2",
    quote: "Great work with great programmer.",
  },
  cinema: {
    name: "Ahmed",
    country: "Egypt",
    project: "cinema application with c#",
    quote: "Great work professionally and committed to deadlines , definitely will work with him again ,thank you",
  },
};
