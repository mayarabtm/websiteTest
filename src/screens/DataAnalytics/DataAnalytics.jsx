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
  { label: "Financial Tech", to: "/financial-tech" },
  { label: "Manufacturing", to: "/manufacturing" },
  { label: "Marketing", to: "/marketing" },
  { label: "Technology", to: "/technology" },
  { label: "Data & Analytics", to: "/data-u38-analytics", active: true },
  { label: "Operations", to: "/operations" },
  { label: "Cyber", to: "/cyber" },
  { label: "Back - Office", to: "/back-office" },
];

export const DataAnalytics = () => {
  return (
    <div
      className="flex flex-col items-center bg-white"
      data-model-id="593:9030"
    >
      <header className="flex w-full max-w-[1277px] items-center justify-between px-10 py-5 bg-white">
        <div className="flex flex-col w-[170px] items-start gap-2.5 p-2.5">
          <img
            className="w-full aspect-[4.5] object-cover"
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
              <div className="[font-family:'Poppins',Helvetica] font-medium text-[#444444] text-sm tracking-[0] leading-[normal]">
                {link.label}
              </div>
            </Link>
          ))}
        </nav>
      </header>

      <div className="flex w-full max-w-[1280px] items-center gap-2 px-10 py-0">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink className="[font-family:'Poppins',Helvetica] font-normal text-[#0096ff] text-xl tracking-[0] leading-[30px]">
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="text-[#444444] text-xl">
              &gt;
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink className="[font-family:'Poppins',Helvetica] font-normal text-[#0096ff] text-xl tracking-[0] leading-[30px]">
                Products
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="text-[#444444] text-xl">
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

      <section className="flex flex-col items-center w-full">
        <div className="flex flex-col w-full max-w-[1280px] min-h-[464px] items-start px-[59px] py-[67px] bg-[url(/img/frame-256.png)] bg-cover bg-[50%_50%]">
          <div className="flex flex-col max-w-[972px] items-start gap-9">
            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#f1f1f1] text-[40px] tracking-[0] leading-[25px]">
              SOLUTIONS
            </h2>

            <h1 className="[font-family:'Poppins',Helvetica] font-semibold text-white text-[80px] tracking-[0] leading-[30px]">
              DATA &amp; ANALYTICS
            </h1>

            <p className="max-w-[962px] [font-family:'Poppins',Helvetica] font-medium text-white text-xl tracking-[0] leading-7">
              Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos.
            </p>
          </div>
        </div>
      </section>

      <main className="flex items-start justify-center gap-[26px] px-0 py-10 w-full">
        <aside className="flex flex-col w-[211px] items-start gap-2 bg-white shadow-[0px_1px_4px_#0000001a]">
          <div className="relative w-full h-[61px]">
            <img
              className="absolute top-0 left-0 w-full h-[61px]"
              alt="Background"
              src="/img/rectangle-347-3.svg"
            />
            <img
              className="absolute top-0 left-0 w-full h-[61px]"
              alt="Background overlay"
              src="/img/rectangle-348-7.png"
            />
            <h3 className="absolute top-4 left-7 [font-family:'Poppins',Helvetica] font-medium text-white text-base tracking-[0] leading-[normal]">
              Business Units
            </h3>
          </div>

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
                className={`[font-family:'Poppins',Helvetica] ${
                  unit.active
                    ? "font-medium text-white"
                    : "font-normal text-[#444444]"
                } text-sm tracking-[0] leading-[normal]`}
              >
                {unit.label}
              </div>
            </Link>
          ))}
        </aside>

        <div className="inline-flex flex-col items-start gap-[42px]">
          <Card className="w-[1012px] bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a]">
            <CardContent className="pt-[33px] px-[26px] pb-[33px]">
              <div className="flex flex-col items-start gap-4">
                <h2 className="[font-family:'Poppins',Helvetica] font-medium text-[#444444] text-xl tracking-[0] leading-4">
                  Overview
                </h2>

                <div className="[font-family:'Poppins',Helvetica] font-normal text-[#444444] text-sm tracking-[0] leading-[30px]">
                  At Stefanini, our Data &amp; Analytics services are designed
                  to empower organizations with actionable insights and
                  data-driven decision-making capabilities. We provide a
                  comprehensive suite of solutions that encompass data
                  management, advanced analytics, and business intelligence. By
                  leveraging cutting-edge technologies and methodologies, we
                  help clients transform raw data into valuable insights,
                  enabling them to identify trends, optimize operations, and
                  enhance customer experiences.
                  <br />
                  <br />
                  Our approach combines data governance, predictive analytics,
                  and visualization tools to ensure that organizations can
                  harness the full potential of their data. We focus on creating
                  tailored solutions that align with our clients&#39; specific
                  business objectives, fostering a culture of data-driven
                  innovation. With our expertise in analytics, we enable
                  businesses to make informed decisions that drive growth and
                  improve operational efficiency.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};
