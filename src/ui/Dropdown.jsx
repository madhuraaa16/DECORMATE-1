import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export const Dropdown = ({ placeholder, options = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <div className="relative w-full mb-4">
      {/* Dropdown button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer w-full px-5 py-2 bg-white border-2 border-gray-300 rounded-full flex items-center justify-between text-gray-700 hover:border-gray-400 transition-colors"
      >
        {selected || placeholder}
        <ChevronDown className="w-5 h-5 text-gray-500" />
      </button>

      {/* Options list */}
      {isOpen && (
        <ul className="absolute mt-1 w-full text-black bg-white border-2 border-gray-300 rounded-xl shadow-lg z-10 max-h-60 overflow-auto">
          {options.map((option, idx) => (
            <li
              key={idx}
              className="px-5 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                setSelected(option);
                setIsOpen(false);
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
      {/* Custom scrollbar styles for webkit browsers */}
      <style jsx>{`
        ul::-webkit-scrollbar {
          width: 8px;
        }
        ul::-webkit-scrollbar-track {
          background: #ffffff;
          border-radius: 10px;
        }
        ul::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
        ul::-webkit-scrollbar-thumb:hover {
          background: #d1d5db;
        }
      `}</style>
    </div>
  );
};
