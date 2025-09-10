import { FaFacebookF, FaYoutube } from "react-icons/fa";
import { FaXTwitter, FaRedditAlien, FaLocationDot } from "react-icons/fa6";
import { IoLogoTiktok, IoMail } from "react-icons/io5";

import { Mail, MapPin } from "lucide-react";
export const services = [
  {
    id: 1,
    title: "Individual Therapy",
    description:
      "Sint tempor consequat ad commodo nostrud occaecat ad nulla labore esse culpa non dolore pariatur fugiat.",
    image: "/service1.webp",
  },
  {
    id: 2,
    title: "Couples Counseling",
    description:
      "Sint tempor consequat ad commodo nostrud occaecat ad nulla labore esse culpa non dolore pariatur fugiat.",
    image: "/service2.webp",
  },
  {
    id: 3,
    title: "Career Counseling",
    description:
      "Sint tempor consequat ad commodo nostrud occaecat ad nulla labore esse culpa non dolore pariatur fugiat.",
    image: "/service3.webp",
  },
  {
    id: 4,
    title: "Stress management",
    description:
      "Sint tempor consequat ad commodo nostrud occaecat ad nulla labore esse culpa non dolore pariatur fugiat.",
    image: "/service4.webp",
  },
  {
    id: 5,
    title: "Anxiety Treatment",
    description:
      "Sint tempor consequat ad commodo nostrud occaecat ad nulla labore esse culpa non dolore pariatur fugiat.",
    image: "/service6.webp",
  },
  {
    id: 6,
    title: "Depression Therapy",
    description:
      "Sint tempor consequat ad commodo nostrud occaecat ad nulla labore esse culpa non dolore pariatur fugiat.",
    image: "/service8.webp",
  },
];


export const pricingPlans = [
  {
    title: "Individual Therapy",
    price: "$150",
    period: "per session",
    description:
      "Dolor laborum ex ut labore officia cupidatat ullamco anim veniam sunt enim aliquip duis dolor anim reprehenderit nulla nostrud.",
    features: ["Personalized", "Confidential", "Effective"],
    image: "/service1.webp",
    popular: false,
  },
  {
    title: "Couples Counseling",
    price: "$180",
    period: "per session",
    description:
      "Dolor laborum ex ut labore officia cupidatat ullamco anim veniam sunt enim aliquip duis dolor anim reprehenderit nulla nostrud.",
    features: ["Personalized", "Confidential", "Effective"],
    image: "/service2.webp",
    popular: true,
  },
  {
    title: "Career Counseling",
    price: "$190",
    period: "per session",
    description:
      "Dolor laborum ex ut labore officia cupidatat ullamco anim veniam sunt enim aliquip duis dolor anim reprehenderit nulla nostrud.",
    features: ["Personalized", "Confidential", "Effective"],
    image: "/service3.webp",
    popular: false,
  },
];

export const footerData = {
  about: {
    logo: "/logo-black.webp",
    description:
      "At Mindthera, we understand that life's challenges can sometimes feel overwhelming, and seeking support can be a daunting step. That's why our team of dedicated therapists is here to provide you with the compassionate guidance and expert care you deserve."
  },
  columns: [
    {
      title: "Company",
      links: [
        { label: "Individual Therapy", href: "#" },
        { label: "Couples Counseling", href: "#services" },
        { label: "Career Counseling", href: "#about" },
        { label: "Stress management", href: "#" },
        { label: "Anxiety Treatment", href: "#contact" },
        { label: "Depression Therapy", href: "#contact" }
      ]
    },
    {
      title: "Our Services",
      links: [
        { label: "About Us", href: "#" },
        { label: "Our Services", href: "#" },
        { label: "Study Case", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Contact Us", href: "#" },
        { label: "Testimonials", href: "#" }
      ]
    }
  ],
  contact: {
    location: {
      title: "Office Location",
      address: "100 S Main St, Los Angeles, CA",
      icon: FaLocationDot
    },
    email: {
      title: "Send a Message",
      address: "contact@mindthera.com",
      icon: IoMail
    }
  },
  social: [
    { platform: "Facebook", icon: FaFacebookF, href: "#" },
    { platform: "Twitter", icon: FaXTwitter, href: "#" },
    { platform: "Reddit", icon: FaRedditAlien, href: "#" },
    { platform: "TikTok", icon: IoLogoTiktok, href: "#" },
    { platform: "YouTube", icon: FaYoutube, href: "#" }
  ],
  bottom: {
    copyright: "Copyright 2025 - Mindthera by Designesia",
    links: [
      { label: "Terms & Conditions", href: "#" },
      { label: "Privacy Policy", href: "#" }
    ]
  }
};



type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
  socials: {
    facebook: string;
    twitter: string;
    instagram: string;
  };
};

export const team: TeamMember[] = [
  {
    id: 1,
    name: "James Dean",
    role: "Psychologist",
    image: "/pic1.webp",
    socials: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
  },
  {
    id: 2,
    name: "Sophia Jenkins",
    role: "Psychologist",
    image: "/pic2.webp",
    socials: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
  },
  {
    id: 3,
    name: "Melissa Taylor",
    role: "Psychologist",
    image: "/pic3.webp",
    socials: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
  },
  {
    id: 4,
    name: "Noah Anderson",
    role: "Psychologist",
    image: "/pic4.webp",
    socials: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
  },
];

export const faqs = [
  {
    question: "What kind of therapy services do you offer?",
    answer:
      "We offer a wide range of therapy services including individual counseling, couples therapy, and group sessions tailored to your needs.",
  },
  {
    question: "Do you offer online therapy options?",
    answer:
      "Yes, we provide secure and confidential online therapy sessions via video calls.",
  },
  {
    question: "How can I schedule an appointment?",
    answer:
      "You can schedule an appointment by contacting us through our website or by calling our office directly.",
  },
  {
    question: "Are your services covered by insurance?",
    answer:
      "Many of our services are covered by insurance. Please check with your provider for specific coverage.",
  },
  {
    question: "Do you offer specialized therapy for specific issues?",
    answer:
      "Yes, we specialize in therapies for anxiety, depression, trauma, and more.",
  },
  {
    question: "Can I choose my therapist?",
    answer:
      "Absolutely! You have the option to select the therapist you feel most comfortable with.",
  },
];
