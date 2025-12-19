import React from "react";
import { Link } from "react-router-dom";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "../../components/ui/breadcrumb";
import { Card, CardContent } from "../../components/ui/card";

const navigationLinks = [
  { label: "Home", to: "/home" },
  { label: "Products", to: "#" },
  { label: "Blog", to: "#" },
  { label: "Practices", to: "#" },
];

const businessUnits = [
  { label: "Financial Tech", to: "/financial-tech", active: false },
  { label: "Manufacturing", to: "/manufacturing", active: true },
  { label: "Marketing", to: "/marketing", active: false },
  { label: "Technology", to: "/technology", active: false },
  { label: "Data & Analytics", to: "/data-u38-analytics", active: false },
  { label: "Operations", to: "/operations", active: false },
  { label: "Cyber", to: "/cyber", active: false },
  { label: "Back - Office", to: "/back-office", active: false },
];

export const Manufacturing = () => {
  return (
    <div
      className="flex flex-col items-center relative bg-white"
      data-model-id="593:9124"
    >
      <header className="flex w-full max-w-[1277px] items-center justify-between px-10 py-5 bg-white">
        <div className="flex flex-col w-[170px] items-start gap-2.5 p-2.5">
          <img
            className="relative self-stretch w-full aspect-[4.5] object-cover"
            alt="Stefanini Logo"
            src="/img/image-2-8.png"
          />
        </div>

        <nav className="inline-flex items-center gap-6">
          {navigationLinks.map((link, index) => (
            <Link
              key={index}
              className="inline-flex items-center justify-center gap-2.5 px-2 py-2.5"
              to={link.to}
            >
              <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-sm tracking-[0] leading-[normal]">
                {link.label}
              </div>
            </Link>
          ))}
        </nav>
      </header>

      <div className="flex w-full max-w-[1280px] items-start gap-2 px-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link
                  to="/home"
                  className="[font-family:'Poppins',Helvetica] font-normal text-[#0096ff] text-xl tracking-[0] leading-[30px]"
                >
                  Home
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="[font-family:'Poppins',Helvetica] font-normal text-[#444444] text-xl tracking-[0] leading-[30px]">
              &gt;
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link
                  to="/products"
                  className="[font-family:'Poppins',Helvetica] font-normal text-[#0096ff] text-xl tracking-[0] leading-[30px]"
                >
                  Products
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="[font-family:'Poppins',Helvetica] font-normal text-[#444444] text-xl tracking-[0] leading-[30px]">
              &gt;
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <span className="[font-family:'Poppins',Helvetica] font-normal text-[#777777] text-xl tracking-[0] leading-[30px]">
                SophieX
              </span>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <section className="flex flex-col items-start px-[59px] py-[67px] w-full bg-[url(/img/frame-265.png)] bg-cover bg-[50%_50%]">
        <div className="flex flex-col w-full max-w-[972px] items-start gap-9">
          <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#f1f1f1] text-[40px] tracking-[0] leading-[25px]">
            SOLUTIONS
          </h2>

          <h1 className="relative flex items-center justify-center self-stretch [font-family:'Poppins',Helvetica] font-semibold text-white text-[80px] tracking-[0] leading-[30px]">
            MANUFACTURING
          </h1>

          <p className="relative flex items-center justify-center w-full max-w-[962px] [font-family:'Poppins',Helvetica] font-medium text-white text-xl tracking-[0] leading-7">
            Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora torquent per conubia nostra, per
            inceptos himenaeos.
          </p>
        </div>
      </section>

      <main className="flex items-start justify-center gap-[26px] px-4 py-10 w-full">
        <aside className="flex flex-col w-[211px] items-start gap-2 bg-white shadow-[0px_1px_4px_#0000001a]">
          <div className="relative w-full h-[61px] bg-[url(/img/rectangle-348-7.png)] bg-cover">
            <div className="absolute top-4 left-7 h-6 flex items-center justify-center [font-family:'Poppins',Helvetica] font-medium text-white text-base tracking-[0] leading-[normal]">
              Business Units
            </div>
          </div>

          <nav className="flex flex-col w-full">
            {businessUnits.map((unit, index) => (
              <Link
                key={index}
                className={`flex items-center gap-2.5 px-5 py-2.5 w-full ${
                  unit.active
                    ? "bg-[#1a7faa] border-l-[3px] border-l-[#1a7faa]"
                    : "bg-white"
                }`}
                to={unit.to}
              >
                <div
                  className={`${
                    unit.active
                      ? "mt-[-3.00px] font-medium text-white"
                      : "mt-[-1.00px] font-normal text-[#444444]"
                  } relative flex items-center justify-center w-fit [font-family:'Poppins',Helvetica] text-sm tracking-[0] leading-[normal]`}
                >
                  {unit.label}
                </div>
              </Link>
            ))}
          </nav>
        </aside>

        <div className="inline-flex flex-col items-start gap-[42px]">
          <Card className="w-[1014px] bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a]">
            <CardContent className="pt-[33px] px-[26px] pb-[33px]">
              <div className="flex flex-col items-start gap-4">
                <h3 className="self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-xl tracking-[0] leading-4">
                  Overview
                </h3>

                <p className="self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#444444] text-sm tracking-[0] leading-[30px]">
                  At Stefanini, we provide Smart Manufacturing solutions that
                  integrate existing and modern technologies to create highly
                  efficient, flexible, and self-adapting manufacturing
                  capabilities. Our consultative approach allows us to work
                  closely with manufacturers to identify their unique challenges
                  and design tailored digital solutions that enhance operational
                  efficiency. By leveraging automation and artificial
                  intelligence, we help businesses streamline their processes
                  and improve productivity.
                  <br />
                  <br />
                  Our Smart Manufacturing services encompass a range of
                  offerings, including real-time performance insights,
                  prescriptive analytics, and intelligent automation. We focus
                  on optimizing industrial operations through innovative
                  technologies, ensuring that our clients can adapt to changing
                  market demands while maintaining high standards of quality and
                  efficiency.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};
