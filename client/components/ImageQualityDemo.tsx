import React, { useState } from "react";

interface ImageComparisonProps {
  src: string;
  alt: string;
  correctionClass: string;
  title: string;
}

const ImageComparison: React.FC<ImageComparisonProps> = ({
  src,
  alt,
  correctionClass,
  title,
}) => {
  const [showCorrected, setShowCorrected] = useState(true);

  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg">
      <div className="relative">
        <img
          src={src}
          alt={alt}
          className={`w-full h-64 object-cover transition-all duration-500 ${
            showCorrected ? correctionClass : ""
          }`}
        />
        <div className="absolute top-4 left-4">
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              showCorrected
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {showCorrected ? "Enhanced" : "Original"}
          </span>
        </div>
        <div className="absolute bottom-4 right-4">
          <button
            onClick={() => setShowCorrected(!showCorrected)}
            className="bg-black bg-opacity-70 text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all"
          >
            Toggle
          </button>
        </div>
      </div>
      <div className="p-4 bg-white">
        <h3 className="font-semibold text-lawfirm-dark-blue">{title}</h3>
        <p className="text-sm text-gray-600 mt-1">
          {showCorrected
            ? "Enhanced with advanced color correction"
            : "Original image without enhancement"}
        </p>
      </div>
    </div>
  );
};

export function ImageQualityDemo() {
  const [isVisible, setIsVisible] = useState(false);

  // Sample images for demonstration
  const demoImages = [
    {
      src: "/assets/images/about-hero.jpg",
      alt: "Professional legal team",
      correctionClass: "img-hero-corrected",
      title: "Hero Section Enhancement",
    },
    {
      src: "/assets/images/team-ceo.jpg",
      alt: "CEO Portrait",
      correctionClass: "img-team-corrected",
      title: "Team Portrait Enhancement",
    },
    {
      src: "/assets/images/firm-overview.jpg",
      alt: "Office Environment",
      correctionClass: "img-office-corrected",
      title: "Office Environment Enhancement",
    },
    {
      src: "/assets/images/faq-hero.jpg",
      alt: "Content Image",
      correctionClass: "img-content-corrected",
      title: "Content Image Enhancement",
    },
  ];

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 bg-lawfirm-gold text-white px-4 py-2 rounded-lg shadow-lg hover:bg-lawfirm-medium-navy transition-colors z-50"
      >
        View Image Enhancements
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-lawfirm-dark-blue">
              Advanced Color Correction Results
            </h2>
            <button
              onClick={() => setIsVisible(false)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {demoImages.map((image, index) => (
              <ImageComparison
                key={index}
                src={image.src}
                alt={image.alt}
                correctionClass={image.correctionClass}
                title={image.title}
              />
            ))}
          </div>

          <div className="bg-lawfirm-light-gray p-6 rounded-lg">
            <h3 className="text-xl font-bold text-lawfirm-dark-blue mb-4">
              Enhancement Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Applied Corrections:</h4>
                <ul className="space-y-1 text-gray-700">
                  <li>• Enhanced contrast (15-35% increase)</li>
                  <li>• Restored natural saturation (15-40% boost)</li>
                  <li>• Improved brightness (4-12% adjustment)</li>
                  <li>• Subtle warmth restoration (1-5° hue shift)</li>
                  <li>• Professional color grading (2-12% sepia)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Benefits:</h4>
                <ul className="space-y-1 text-gray-700">
                  <li>• Natural, vibrant colors</li>
                  <li>• Improved skin tone accuracy</li>
                  <li>• Enhanced environmental details</li>
                  <li>• Professional visual impact</li>
                  <li>• Consistent brand appearance</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
