import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Accordion({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-5xl mx-auto my-6 px-4 sm:px-6 lg:px-0">
      <div className="bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md border border-gray-200">

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between text-left
                     px-4 py-4
                     sm:px-6 sm:py-5"
          aria-expanded={isOpen}
        >
          <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-black pr-3">
            {title}
          </h3>

          {/* Chevron */}
          <span
            className={`flex-shrink-0 transform transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
          </span>
        </button>

        {/* Content */}
        <div
          className={`transition-all duration-500 ease-in-out overflow-hidden ${
            isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pb-5 pt-2 sm:px-6 text-sm sm:text-base lg:text-lg text-black leading-relaxed">
            {children}
          </div>
        </div>

      </div>
    </div>
  );
}
