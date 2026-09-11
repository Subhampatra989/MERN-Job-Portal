import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl font-bold">Job Hunt</h2>
            <p className="text-sm text-gray-500">
              © 2026 Your Company. All rights reserved.
            </p>
          </div>

          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-500">
              Facebook
            </a>
            <a href="#" className="hover:text-gray-500">
              Twitter
            </a>
            <a href="#" className="hover:text-gray-500">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;