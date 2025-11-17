import { Link } from "react-router-dom";

export default function Services() {
  return (
    <div className="min-h-screen bg-[#1E1E1E] font-montserrat flex flex-col items-center justify-center px-4">
      <div className="max-w-2xl text-center space-y-6">
        <h1 className="text-white text-4xl md:text-6xl font-medium">
          Services Page
        </h1>
        <p className="text-white text-lg font-light">
          This page is under construction. Please continue prompting to fill in
          the content if you'd like to develop this section.
        </p>
        <Link
          to="/"
          className="inline-block bg-white text-[#1E1E1E] px-6 py-3 text-base font-medium hover:bg-gray-100 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
