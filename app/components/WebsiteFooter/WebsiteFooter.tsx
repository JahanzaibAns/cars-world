'use client';

import Link from 'next/link';
// import Logo from "../../../public/images/logo/logo.png";
import Image from "next/image";
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-6 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          {/* <Link href="/">
            <Image
              src={Logo}
              alt="RoverMitra Logo"
              className="object-cover mx-auto mb-4"
            />
          </Link> */}
          <p className="text-sm text-gray-300 mb-6 text-center">
            <em>
              Our mission is to make travel experience seamless, inspiring to your dreams. Explore the world with confidence.
            </em>
          </p>
          <div className="flex gap-4 text-white text-lg items-center justify-center flex-wrap w-full">
            <FaInstagram className="hover:text-gray-400 transition" />
            <FaFacebookF className="hover:text-gray-400 transition" />
            <FaTwitter className="hover:text-gray-400 transition" />
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase mb-4 tracking-wide">Quick Links</h3>
          <ul className="space-y-3">
            {[
              { name: 'Contact Us', href: '/contact-us' },
              { name: 'Home', href: '/' },
              { name: 'Destinations', href: '/' },
              { name: 'Blogs', href: '/blogs' },
              { name: 'About Us', href: '/about-us' },
              { name: 'Travel Packages', href: '/' }
            ].map((item, idx) => (
              <li key={idx}>
                <Link href={item.href} className="footer-link">{item.name}</Link>
              </li>
            ))}
          </ul>

        </div>

        <div>
          <h3 className="text-sm font-bold uppercase mb-4 tracking-wide">Support</h3>
          <ul className="space-y-3">
            {[
              { name: 'Privacy Policy', path: '/privacy-policy' },
              { name: 'Terms & Conditions', path: '/terms-and-conditions' },
              { name: 'Blogs', path: '/blogs' },
              { name: 'LinkedIn', path: 'https://www.linkedin.com', external: true },
              { name: 'Community', path: '/community' },
              { name: 'FAQ', path: '/faq' },
            ].map((item, idx) => (
              <li key={idx}>
                {item.external ? (
                  <a href={item.path} className="footer-link" target="_blank" rel="noopener noreferrer">
                    {item.name}
                  </a>
                ) : (
                  <Link href={item.path} className="footer-link">
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase mb-4 tracking-wide">Get In Touch</h3>
          <ul className="space-y-4 text-sm text-gray-300">
            <li>
              <Link href={"mailto:info@rovermitra.com"}>
                <span className="block font-semibold text-white">Email</span>
                info@rovermitra.com
              </Link>
            </li>
            <li>
              <span className="block font-semibold text-white">Address</span>
              Germany
            </li>
            <li>
              <Link href={"tel:+491623218472"}>
                <span className="block font-semibold text-white">Number</span>
                +49 162 3218472
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
        Copyrights © 2025. All Rights Reserved
      </div>


    </footer>
  );
};

export default Footer;
