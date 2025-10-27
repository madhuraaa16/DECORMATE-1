import React, { useState } from "react";
import { motion } from "framer-motion";
import { ImageUpload } from "../ui/ImageUpload";
import { StyleSelector } from "../ui/StyleSelector";
import { Dropdown } from "../ui/Dropdown";
import { BudgetSlider } from "../ui/BudgetSlider";
import { LocationInput } from "../ui/LocationInput";
import { RequirementsInput } from "../ui/RequirementsInput";
import { useNavigate } from "react-router-dom";

const UploadData = () => {
  const [selectedStyle, setSelectedStyle] = useState("modern");
  const [budget, setBudget] = useState(2000);
  const [location, setLocation] = useState("");
  const [requirements, setRequirements] = useState("");
  const [uploadedImage, setUploadedImage] = useState(null);
  const navigate = useNavigate();

  const handleGenerate = () => {
    console.log("Generating with:", {
      style: selectedStyle,
      budget,
      location,
      requirements,
      image: uploadedImage,
    });
    navigate('/results');
  };

  return (
    <div className="min-h-screen w-full bg-white">
      {/* Header */}
      <div className="flex justify-between p-6">
        <span>
          <svg
            width="36"
            height="44"
            viewBox="0 0 56 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M25.8221 31.9883C9.96457 31.9709 2.75375 20.7431 2.55631 7.48781C2.51435 4.91245 4.36353 3.47917 6.67329 3.47917H25.1638C39.5913 3.47917 52.9415 15.0623 53.4442 32C52.9415 48.9435 39.5913 60.5208 25.1578 60.5208H6.67313C4.36337 60.5208 2.51419 59.0875 2.55615 56.5122C2.75359 43.2626 9.96441 32.0291 25.822 32.0117L33.266 32C40.8771 31.9775 47.0659 37.9669 47.089 45.3777C47.089 45.4009 47.089 45.4244 47.089 45.4477V49.7942"
              stroke="#F3A49C"
              stroke-width="5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
        <span className="text-4xl font-bold text-rose mt-12">
          Experience the magic of AI Remodeling
        </span>
        <div className="w-14 h-14 rounded-full flex items-center justify-center">
          <svg
            width="48"
            height="48"
            viewBox="0 0 90 90"
            xmlns="http://www.w3.org/2000/svg"
          >
            <image
              href="data:image/png;base64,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"
              width="90"
              height="90"
              preserveAspectRatio="xMidYMid slice"
            />
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-12 pb-6">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="text-gray-600 text-base">
            Transform any room, choose a style, and watch as AI instantly
            reimagines your environment
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Upload */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <ImageUpload onImageUpload={setUploadedImage} />
          </motion.div>

          {/* Right Column - Options */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <StyleSelector
              selectedStyle={selectedStyle}
              onStyleSelect={setSelectedStyle}
            />

            <Dropdown
              placeholder="Choose color theme"
              options={["White", "Beige", "Black", "Pink", "Blue", "Green"]}
            />
            <Dropdown
              placeholder="Select furniture to change"
              options={["Sofa", "Bed", "Lamp", "Rug", "Wall"]}
            />

            <RequirementsInput
              requirements={requirements}
              onRequirementsChange={setRequirements}
            />

            <BudgetSlider budget={budget} onBudgetChange={setBudget} />

            <LocationInput location={location} onLocationChange={setLocation} />

            {/* Generate Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerate}
              className="cursor-pointer w-full py-3 bg-lightrose text-white rounded-full font-semibold text-md hover:bg-rose transition-colors"
            >
              Generate
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default UploadData;
