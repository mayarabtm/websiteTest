import React from "react";
import { Link } from "react-router-dom";

const navigationItems = [
  { label: "Home", href: "/home" },
  { label: "Products", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Practices", href: "#" },
];

export const FrameSubsection = () => {
  return (
    <header className="flex w-full items-center justify-between px-10 py-5 bg-white">
      <div className="flex flex-col w-[170px] items-start gap-2.5 p-2.5">
        <img
          className="w-full aspect-[4.5] object-cover"
          alt="Image"
          src="/img/image-2-8.png"
        />
      </div>

      <nav className="inline-flex items-center gap-6">
        {navigationItems.map((item, index) =>
          index === 0 ? (
            <Link
              key={item.label}
              className="inline-flex items-center justify-center gap-2.5 px-2 py-2.5"
              to={item.href}
            >
              <div className="flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-sm tracking-[0] leading-[normal]">
                {item.label}
              </div>
            </Link>
          ) : (
            <button
              key={item.label}
              className="inline-flex items-center justify-center gap-2.5 px-2 py-2.5 cursor-pointer"
            >
              <div className="flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-sm tracking-[0] leading-[normal]">
                {item.label}
              </div>
            </button>
          ),
        )}
      </nav>
    </header>
  );
};
