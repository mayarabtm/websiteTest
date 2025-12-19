import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const navigationItems = [
  { label: "Home", to: "/home" },
  { label: "Products", to: "#" },
  { label: "Blog", to: "#" },
  { label: "Practices", to: "#" },
];

const breadcrumbItems = [
  { label: "Home", to: "#", color: "text-[#0096ff]" },
  { label: "Products", to: "#", color: "text-[#0096ff]" },
  { label: "SophieX", to: "#", color: "text-[#777777]" },
];

const businessUnits = [
  { label: "Financial Tech", to: "/financial-tech", active: false },
  { label: "Manufacturing", to: "/manufacturing", active: false },
  { label: "Marketing", to: "/marketing", active: true },
  { label: "Technology", to: "/technology", active: false },
  { label: "Data & Analytics", to: "/data-u38-analytics", active: false },
  { label: "Operations", to: "/operations", active: false },
  { label: "Cyber", to: "/cyber", active: false },
  { label: "Back - Office", to: "/back-office", active: false },
];

export const Marketing = () => {
  return (
    <div
      className="flex flex-col items-center relative bg-white"
      data-model-id="593:9006"
    >
      <header className="flex w-full max-w-[1277px] items-center justify-between px-10 py-5 relative bg-white">
        <div className="flex flex-col w-[170px] items-start gap-2.5 p-2.5 relative">
          <img
            className="relative self-stretch w-full aspect-[4.5] object-cover"
            alt="Stefanini Logo"
            src="/img/image-2-8.png"
          />
        </div>

        <nav className="inline-flex items-center gap-6 relative">
          {navigationItems.map((item, index) => (
            <React.Fragment key={index}>
              {item.to === "/home" ? (
                <Link
                  className="inline-flex items-center justify-center gap-2.5 px-2 py-2.5 relative"
                  to={item.to}
                >
                  <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-sm tracking-[0] leading-[normal]">
                    {item.label}
                  </div>
                </Link>
              ) : (
                <Button
                  variant="ghost"
                  className="inline-flex items-center justify-center gap-2.5 px-2 py-2.5 relative h-auto hover:bg-transparent"
                  asChild
                >
                  <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-sm tracking-[0] leading-[normal]">
                    {item.label}
                  </div>
                </Button>
              )}
            </React.Fragment>
          ))}
        </nav>
      </header>

      <nav
        className="flex w-full max-w-[1280px] items-center gap-2 px-10 py-0 relative"
        aria-label="Breadcrumb"
      >
        {breadcrumbItems.map((item, index) => (
          <React.Fragment key={index}>
            <div
              className={`relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-normal text-xl tracking-[0] leading-[30px] whitespace-nowrap ${item.color}`}
            >
              {item.label}
              {index < breadcrumbItems.length - 1 && (
                <span className="text-[#444444] ml-2">&gt;</span>
              )}
            </div>
          </React.Fragment>
        ))}
      </nav>

      <section className="flex flex-col items-start relative self-stretch w-full">
        <div className="flex flex-col min-h-[464px] items-start px-[59px] py-[67px] relative self-stretch w-full bg-[url(/img/frame-254.png)] bg-cover bg-[50%_50%]">
          <div className="flex flex-col w-full max-w-[972px] items-start gap-9 relative">
            <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#f1f1f1] text-[40px] tracking-[0] leading-[25px]">
              SOLUTIONS
            </h2>

            <h1 className="relative flex items-center justify-center self-stretch [font-family:'Poppins',Helvetica] font-semibold text-white text-[80px] tracking-[0] leading-[30px]">
              MARKETING
            </h1>

            <p className="relative flex items-center justify-center w-full max-w-[962px] [font-family:'Poppins',Helvetica] font-medium text-white text-xl tracking-[0] leading-7">
              Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos.
            </p>
          </div>
        </div>
      </section>

      <main className="flex items-start justify-center gap-[26px] px-0 py-10 relative self-stretch w-full">
        <aside className="flex flex-col w-[211px] items-start gap-2 relative bg-white shadow-[0px_1px_4px_#0000001a]">
          <div className="relative w-full">
            <div className="relative w-full h-[61px] bg-gradient-to-r from-[#1a7faa] to-[#1a7faa]">
              <img
                className="absolute top-0 left-0 w-full h-[61px]"
                alt=""
                src="/img/rectangle-347-5.svg"
              />
              <img
                className="absolute top-0 left-0 w-full h-[61px]"
                alt=""
                src="/img/rectangle-348-7.png"
              />
              <h3 className="absolute top-4 left-7 h-6 flex items-center justify-center [font-family:'Poppins',Helvetica] font-medium text-white text-base tracking-[0] leading-[normal]">
                Business Units
              </h3>
            </div>
          </div>

          <nav className="flex flex-col w-full">
            {businessUnits.map((unit, index) => (
              <Link
                key={index}
                className={`flex items-center gap-2.5 px-5 py-2.5 relative self-stretch w-full ${
                  unit.active
                    ? "bg-[#1a7faa] border-l-[3px] border-l-[#1a7faa]"
                    : "bg-white"
                }`}
                to={unit.to}
              >
                <div
                  className={`${
                    unit.active ? "mt-[-3.00px]" : "mt-[-1.00px]"
                  } ${
                    unit.active
                      ? "font-medium text-white"
                      : "font-normal text-[#444444]"
                  } relative flex items-center justify-center w-fit [font-family:'Poppins',Helvetica] text-sm tracking-[0] leading-[normal]`}
                >
                  {unit.label}
                </div>
              </Link>
            ))}
          </nav>
        </aside>

        <div className="inline-flex flex-col items-start gap-[42px] relative">
          <Card className="w-full max-w-[1012px] bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a] border-0">
            <CardContent className="pt-[33px] px-[26px] pb-[33px]">
              <div className="flex flex-col items-start gap-4">
                <h2 className="relative self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-xl tracking-[0] leading-4">
                  Overview
                </h2>

                <p className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#444444] text-sm tracking-[0] leading-[30px]">
                  At Stefanini, our Marketing Services are designed to help
                  businesses enhance their brand presence and engage effectively
                  with their target audience. We offer a range of solutions,
                  including digital marketing, content creation, social media
                  management, and data analytics, all aimed at driving customer
                  engagement and improving marketing ROI. Our team of experts
                  collaborates with clients to develop tailored strategies that
                  align with their business goals and resonate with their
                  audience.
                  <br />
                  <br />
                  We leverage advanced technologies and data-driven insights to
                  optimize marketing campaigns and enhance customer experiences.
                  By utilizing tools such as marketing automation and customer
                  relationship management (CRM), we empower organizations to
                  streamline their marketing efforts and achieve measurable
                  results.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};
