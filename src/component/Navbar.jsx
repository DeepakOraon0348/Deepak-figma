import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // icon library

const Navbar = () => {
  const [images, setImages] = useState([
    "https://images.pexels.com/photos/34408230/pexels-photo-34408230.jpeg",
    "https://images.pexels.com/photos/34315536/pexels-photo-34315536.jpeg",
    "https://images.pexels.com/photos/34178209/pexels-photo-34178209.jpeg",
    "https://images.pexels.com/photos/10324250/pexels-photo-10324250.jpeg",
    "https://images.pexels.com/photos/10324250/pexels-photo-10324251.jpeg",
    "https://images.pexels.com/photos/10324250/pexels-photo-10324252.jpeg",
  ]);

  const [startIndex, setStartIndex] = useState(0);

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const newImages = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...newImages]);
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev > 0 ? prev - 1 : images.length - 3));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1 < images.length - 2 ? prev + 1 : 0));
  };

  const visibleImages = images.slice(startIndex, startIndex + 3);

  return (
    <div className="w-full flex justify-end bg-gray-900 text-white min-h-screen p-8">
      <div className="w-full flex flex-col gap-8">
        {/* About Section */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
          <div className=" w-auto bg-gray-900 p-3 flex gap-3 md:2 mb-4 rounded-xl">
            <button className="px-4 py-2 bg-gray-900 rounded-xl hover:bg-gray-700 transition-all duration-1200 ease-in-out ">About Me</button>
            <button className="px-4 py-2 bg-gray-900 rounded-xl hover:bg-gray-700 transition-all duration-1200 ease-in-out">Experiences</button>
            <button className="px-4 py-2 bg-gray-900 rounded-xl hover:bg-gray-700 transition-all duration-1200 ease-in-out">Recommended</button>
          </div>
          <p className="text-gray-300">
            I'm Deepak Oraon, a passionate Full Stack Developer pursuing B.Tech in CSE at Chaibasa Engineering College (JUT).
I enjoy building responsive web applications using React, Node.js, Express.js, and MongoDB. My goal is to create efficient, scalable, and user-friendly digital solutions that make a real impact.
          </p>
        </div>

        {/* Gallery Section */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
          {/* Header Row */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Gallery</h2>

            <div className="flex items-center gap-3">

              {/* Add Image Button */}
              <label className="bg-gray-700 px-4 py-2 rounded-xl cursor-pointer hover:bg-gray-600">
                + Add Image
                <input
                  type="file"
                  multiple
                  onChange={handleFiles}
                  className="hidden"
                  accept="image/*"
                />
              </label>

              {/* Left Arrow */}
              <button
                onClick={handlePrev}
                className="p-2 bg-gray-700 rounded-full hover:bg-gray-600 transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Right Arrow */}
              <button
                onClick={handleNext}
                className="p-2 bg-gray-700 rounded-full hover:bg-gray-600 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Gallery Images */}
          <div className="grid grid-cols-3 gap-3">
            {visibleImages.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`upload-${idx}`}
                className="rounded-xl object-cover w-full h-40 transform transition-all duration-500 ease-in-out hover:scale-110 hover:rotate-[3deg]"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
