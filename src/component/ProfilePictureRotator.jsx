import { useEffect, useState } from 'react';
import './ProfilePictureRotator.css';

const ProfilePictureRotator = ({ images, alt = 'Profile' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 15000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    
      <img
        src={images[currentIndex % images.length]}
        alt={alt}
        className="fade-in hero-image"
      />

  );
};

export default ProfilePictureRotator;


