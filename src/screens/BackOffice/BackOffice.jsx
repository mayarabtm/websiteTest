import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "../../components/ui/card";

const navigationLinks = [
  { label: "Home", to: "/home" },
  { label: "Products", to: "#" },
  { label: "Blog", to: "#" },
  { label: "Practices", to: "#" },
];

const breadcrumbItems = [
  { label: "Home", to: "#", active: true },
  { label: "Products", to: "#", active: true },
  { label: "SophieX", to: "#", active: false },
];

const businessUnits = [
  { label: "Financial Tech", to: "/financial-tech" },
  { label: "Manufacturing", to: "/manufacturing" },
  { label: "Marketing", to: "/marketing" },
  { label: "Technology", to: "/technology" },
  { label: "Data & Analytics", to: "/data-u38-analytics" },
  { label: "Operations", to: "/operations" },
  { label: "Cyber", to: "/cyber" },
  { label: "Back - Office", to: "/back-office", isActive: true },
];

export const BackOffice = () => {
  return (
    <div
      className="flex flex-col items-center relative bg-white"
      data-model-id="593:9101"
    >
      <header className="flex w-full max-w-[1277px] items-center justify-between px-10 py-5 relative bg-white">
        <div className="flex flex-col w-[170px] items-start gap-2.5 p-2.5 relative">
          <img
            className="relative self-stretch w-full aspect-[4.5] object-cover"
            alt="Image"
            src="/img/image-2-8.png"
          />
        </div>

        <nav className="inline-flex items-center gap-6 relative flex-[0_0_auto]">
          {navigationLinks.map((link, index) => (
            <Link
              key={index}
              className="inline-flex items-center justify-center gap-2.5 px-2 py-2.5 relative flex-[0_0_auto]"
              to={link.to}
            >
              <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-sm tracking-[0] leading-[normal]">
                {link.label}
              </div>
            </Link>
          ))}
        </nav>
      </header>

      <nav
        className="flex w-full max-w-[1280px] items-start gap-2 relative px-10"
        aria-label="Breadcrumb"
      >
        {breadcrumbItems.map((item, index) => (
          <React.Fragment key={index}>
            <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-normal text-xl tracking-[0] leading-[30px] whitespace-nowrap">
              <span
                className={item.active ? "text-[#0096ff]" : "text-[#777777]"}
              >
                {item.label}
              </span>
              {index < breadcrumbItems.length - 1 && (
                <span className="text-[#444444]"> &gt;</span>
              )}
            </div>
          </React.Fragment>
        ))}
      </nav>

      <section className="flex flex-col items-start px-[59px] py-[67px] relative self-stretch w-full bg-[url(/img/frame-262.png)] bg-cover bg-[50%_50%]">
        <div className="flex flex-col w-full max-w-[972px] items-start gap-9 relative">
          <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#f1f1f1] text-[40px] tracking-[0] leading-[25px]">
            SOLUTIONS
          </h2>

          <h1 className="relative flex items-center justify-center self-stretch [font-family:'Poppins',Helvetica] font-semibold text-white text-[80px] tracking-[0] leading-[30px]">
            BACK OFFICE
          </h1>

          <p className="relative flex items-center justify-center w-full max-w-[962px] [font-family:'Poppins',Helvetica] font-medium text-white text-xl tracking-[0] leading-7">
            Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora torquent per conubia nostra, per
            inceptos himenaeos.
          </p>
        </div>
      </section>

      <main className="flex items-start justify-center gap-[26px] px-10 py-10 relative self-stretch w-full">
        <aside className="flex flex-col w-[211px] items-start gap-2 relative bg-white shadow-[0px_1px_4px_#0000001a]">
          <div className="relative w-full">
            <img
              className="w-full h-[61px]"
              alt="Rectangle"
              src="/img/rectangle-347-1.svg"
            />
            <img
              className="absolute top-0 left-0 w-full h-[61px]"
              alt="Rectangle"
              src="/img/rectangle-348-7.png"
            />
            <h3 className="absolute top-4 left-7 h-6 flex items-center justify-center [font-family:'Poppins',Helvetica] font-medium text-white text-base tracking-[0] leading-[normal]">
              Business Units
            </h3>
          </div>

          <nav className="flex flex-col w-full">
            {businessUnits.map((unit, index) => (
              <Link
                key={index}
                className={`flex items-center gap-2.5 px-5 py-2.5 relative self-stretch w-full ${
                  unit.isActive
                    ? "bg-[#1a7faa] border-l-[3px] border-l-solid"
                    : "bg-white"
                }`}
                to={unit.to}
              >
                <div
                  className={`relative flex items-center justify-center w-fit ${
                    unit.isActive ? "mt-[-3.00px]" : "mt-[-1.00px]"
                  } [font-family:'Poppins',Helvetica] ${
                    unit.isActive
                      ? "font-medium text-white"
                      : "font-normal text-[#444444]"
                  } text-sm tracking-[0] leading-[normal]`}
                >
                  {unit.label}
                </div>
              </Link>
            ))}
          </nav>
        </aside>

        <div className="inline-flex flex-col items-start gap-[42px] relative flex-[0_0_auto]">
          <Card className="w-[1013px] bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a]">
            <CardContent className="pt-[33px] px-[26px] pb-[33px]">
              <div className="flex flex-col items-start gap-4">
                <h2 className="relative self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-xl tracking-[0] leading-4">
                  Overview
                </h2>

                <p className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#444444] text-sm tracking-[0] leading-[30px]">
                  At Stefanini, our Back-Office solutions are designed to
                  empower internal teams, enabling them to work smarter and more
                  efficiently. By integrating advanced technologies like
                  artificial intelligence and automation, we streamline
                  processes, reduce manual tasks, and enhance collaboration.
                  This holistic approach not only improves productivity but also
                  fosters a culture of innovation and continuous improvement,
                  allowing organizations to focus on strategic initiatives that
                  drive growth and success. Our goal is to create an environment
                  where employees can thrive, equipped with the tools they need
                  to perform their best.
                  <br />
                  <br />
                  Our Back-Office services encompass key areas such as Finance,
                  Procurement and Legal, Sales and Pre-Sales, PMO, People &amp;
                  Performance (HR) and more. Through these services, we help
                  organizations elevate their operational capabilities and
                  achieve their business objectives.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};
