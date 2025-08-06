'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
// import Logo from '../../../public/images/logo/logo.png'; // use your path
// import styles from './Preloader.module.scss'
const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => {
      setTimeout(() => {
        setIsLoading(false);
      }, 500); // smooth fade delay
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => window.removeEventListener('load', handleLoad);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white transition-opacity duration-500">
      <div className="animate-pulse-slow">
        {/* <Image
          src={Logo}
          alt="Rover Mitra Logo"
          className="w-28 h-auto"
          priority
        /> */}
      </div>
    </div>
  );
};

export default Preloader;
