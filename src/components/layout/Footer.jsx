import React from "react";

const Footer = () => {
  return (
    <footer className="mt-auto w-full py-xl bg-surface-container-low border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-md">
        <div className="flex items-center gap-md">
          <span className="font-title-md text-title-md font-bold text-primary">NeuroLearn AI</span>
          <span className="text-on-surface-variant/40">|</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            © {new Date().getFullYear()} NeuroLearn AI. All rights reserved.
          </span>
        </div>
        <div className="flex gap-lg">
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#privacy">
            Privacy Policy
          </a>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#terms">
            Terms of Service
          </a>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#support">
            Contact Support
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
