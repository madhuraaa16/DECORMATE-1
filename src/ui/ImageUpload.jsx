import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload } from 'lucide-react';

export const ImageUpload = ({ onImageUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      onImageUpload(files[0]);
    }
  };

  const handleFileInput = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      onImageUpload(files[0]);
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-gray-700 font-medium mb-4">Upload your room image</h3>
      <motion.div
        whileHover={{ scale: 1.01 }}
        className={`border-2 border-dashed rounded-3xl p-12 h-78 flex flex-col items-center justify-center cursor-pointer transition-colors ${
          isDragging ? 'border-rose-400 bg-rose-50' : 'border-gray-300 bg-white'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input').click()}
      >
        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
          <Upload className="w-8 h-8 text-gray-600" />
        </div>
        <p className="text-gray-600 text-center text-sm">
          Choose file or drag and drop<br />Max 5MB • JPG, PNG only
        </p>
        <input
          id="file-input"
          type="file"
          className="hidden"
          accept=".jpg,.jpeg,.png"
          onChange={handleFileInput}
        />
      </motion.div>
    </div>
  );
};