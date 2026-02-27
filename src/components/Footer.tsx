import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 px-6 bg-gradient-to-t from-black/40 to-transparent flex flex-col items-center justify-center gap-4 mt-auto">
      <span className="text-[10px] uppercase tracking-[0.4em] text-gray-500 font-medium">
        DESENVOLVIDO POR
      </span>
      <a 
        href="https://www.easybyzcreator.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="transition-all duration-700 active:scale-95"
      >
        <img 
          src="https://i.ibb.co/Xf0T4snH/patitour-2026-01-27-T112542-860.png" 
          alt="EasyByzCreator Logo" 
          className="w-28 h-auto object-contain transition-all duration-700 grayscale opacity-40 hover:grayscale-0 hover:opacity-100"
        />
      </a>
    </footer>
  );
};

export default Footer;
