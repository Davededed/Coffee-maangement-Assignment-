import React, { useState, useEffect } from 'react';

const carouselImages = [
  {
    src: '/public/assets/images/coffee1.webp',
    alt: 'Artisan Coffee Brewing',
    title: 'Premium Coffee Selection',
    description: 'Discover our handpicked collection of world-class coffee beans'
  },
  {
    src: '/public/assets/images/coffee2.jpg',
    alt: 'Coffee Beans',
    title: 'Fresh Roasted Daily',
    description: 'Experience the perfect blend of flavor and aroma'
  },
  {
    src: '/public/assets/images/coffee3.webp',
    alt: 'Coffee Cup',
    title: 'Expertly Crafted',
    description: 'From bean to cup, excellence in every sip'
  }
];

export const Carousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageError, setImageError] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const handleImageError = (index: number) => {
    setImageError(prev => {
      const newErrors = [...prev];
      newErrors[index] = true;
      return newErrors;
    });
  };

  return (
    <div className="relative h-[500px] overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-r from-amber-900 via-amber-800 to-amber-700">
      {carouselImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {!imageError[index] ? (
            <>
              {/* Image */}
              <img
                src={image.src}
                alt={image.alt}
                className="absolute inset-0 w-full h-full object-cover"
                onError={() => handleImageError(index)}
              />
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            </>
          ) : (
            /* Fallback gradient if image fails to load */
            <div className="absolute inset-0 bg-gradient-to-r from-amber-900 via-amber-800 to-amber-700"></div>
          )}

          {/* Content */}
          <div className="relative w-full h-full flex items-center justify-center z-10">
            <div className="text-center text-white px-8">
              <h2 className="text-5xl font-bold mb-4 drop-shadow-2xl">
                {image.title}
              </h2>
              <p className="text-xl mb-8 text-amber-100 drop-shadow-lg">
                {image.description}
              </p>
              <div className="text-8xl drop-shadow-2xl">☕</div>
            </div>
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-3 z-20">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-white w-8'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};