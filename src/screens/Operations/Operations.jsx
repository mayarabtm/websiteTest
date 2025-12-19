import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "../../components/ui/card";

const navigationItems = [
  { label: "Home", path: "/home" },
  { label: "Products", path: "#" },
  { label: "Blog", path: "#" },
  { label: "Practices", path: "#" },
];

const breadcrumbItems = [
  { label: "Home", path: "#", active: true },
  { label: "Products", path: "#", active: true },
  { label: "SophieX", path: "#", active: false },
];

const businessUnits = [
  { label: "Financial Tech", path: "/financial-tech" },
  { label: "Manufacturing", path: "/manufacturing" },
  { label: "Marketing", path: "/marketing" },
  { label: "Technology", path: "/technology" },
  { label: "Data & Analytics", path: "/data-u38-analytics" },
  { label: "Operations", path: "/operations", active: true },
  { label: "Cyber", path: "/cyber" },
  { label: "Back - Office", path: "/back-office" },
];

export const Operations = () => {
  return (
    <div
      className="flex flex-col items-center bg-white overflow-hidden"
      data-model-id="593:9054"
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
          {navigationItems.map((item, index) => (
            <Link
              key={index}
              className="inline-flex items-center justify-center gap-2.5 px-2 py-2.5"
              to={item.path}
            >
              <div className="flex items-center justify-center w-fit [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-sm tracking-[0] leading-[normal]">
                {item.label}
              </div>
            </Link>
          ))}
        </nav>
      </header>

      <div className="flex w-full max-w-[1280px] items-start gap-2 px-4">
        {breadcrumbItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-center w-fit [font-family:'Poppins',Helvetica] font-normal text-xl tracking-[0] leading-[30px] whitespace-nowrap"
          >
            <span className={item.active ? "text-[#0096ff]" : "text-[#777777]"}>
              {item.label}
            </span>
            {index < breadcrumbItems.length - 1 && (
              <span className="text-[#444444]"> &gt;</span>
            )}
          </div>
        ))}
      </div>

      <section className="w-full max-w-[1283px]">
        <div className="flex flex-col w-full items-start px-[59px] py-[67px] bg-[url(/img/frame-258.png)] bg-cover bg-[50%_50%]">
          <div className="flex flex-col max-w-[972px] items-start gap-9">
            <h2 className="flex items-center justify-center w-fit [font-family:'Poppins',Helvetica] font-semibold text-[#f1f1f1] text-[40px] tracking-[0] leading-[25px] whitespace-nowrap">
              SOLUTIONS
            </h2>

            <h1 className="flex items-center justify-center w-fit [font-family:'Poppins',Helvetica] font-semibold text-white text-[80px] tracking-[0] leading-[30px] whitespace-nowrap">
              OPERATIONS
            </h1>

            <p className="flex items-center justify-center max-w-[962px] [font-family:'Poppins',Helvetica] font-medium text-white text-xl tracking-[0] leading-7">
              Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos.
            </p>
          </div>
        </div>
      </section>

      <main className="flex items-start justify-center gap-[26px] px-4 py-10 w-full max-w-[1280px]">
        <aside className="flex flex-col w-[211px] items-start gap-2 bg-white shadow-[0px_1px_4px_#0000001a]">
          <div className="relative w-full">
            <img
              className="w-full h-[61px]"
              alt="Rectangle"
              src="/img/rectangle-347-4.svg"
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

          {businessUnits.map((unit, index) => (
            <Link
              key={index}
              className={`flex items-center gap-2.5 px-5 py-2.5 w-full ${
                unit.active
                  ? "bg-[#1a7faa] border-l-[3px] border-l-[#1a7faa]"
                  : "bg-white"
              }`}
              to={unit.path}
            >
              <div
                className={`flex items-center justify-center w-fit [font-family:'Poppins',Helvetica] text-sm tracking-[0] leading-[normal] ${
                  unit.active
                    ? "font-medium text-white"
                    : "font-normal text-[#444444]"
                }`}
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

                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#444444] text-sm tracking-[0] leading-[30px]">
                  At Stefanini, our Operations services integrate Business
                  Process Outsourcing (BPO) with advanced Artificial
                  Intelligence solutions to enhance efficiency and streamline
                  processes. We focus on transforming traditional business
                  operations by leveraging AI to automate repetitive tasks,
                  optimize workflows, and improve decision-making. Our services
                  encompass various sectors, including human resources, finance,
                  and procurement, ensuring that organizations can achieve
                  significant cost savings and operational improvements.
                  <br />
                  <br />
                  We also emphasize the importance of a human-centric approach,
                  utilizing our AI platform, Sophie, to provide personalized
                  support and enhance user experiences. By integrating AI with
                  BPO processes, we enable businesses to deliver superior
                  customer service and foster a culture of innovation. Our
                  commitment to continuous improvement and technology investment
                  positions us as a reliable partner in navigating the
                  complexities of digital transformation.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};
