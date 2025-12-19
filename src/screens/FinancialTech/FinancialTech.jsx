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
  { label: "Home", path: "#", isActive: true },
  { label: "Products", path: "#", isActive: true },
  { label: "SophieX", path: "#", isActive: false },
];

const businessUnits = [
  { label: "Financial Tech", path: "/financial-tech", isActive: true },
  { label: "Manufacturing", path: "/manufacturing", isActive: false },
  { label: "Marketing", path: "/marketing", isActive: false },
  { label: "Technology", path: "/technology", isActive: false },
  { label: "Data & Analytics", path: "/data-u38-analytics", isActive: false },
  { label: "Operations", path: "/operations", isActive: false },
  { label: "Cyber", path: "/cyber", isActive: false },
  { label: "Back - Office", path: "/back-office", isActive: false },
];

export const FinancialTech = () => {
  return (
    <div
      className="flex flex-col items-center relative bg-white"
      data-model-id="593:9147"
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
          {navigationItems.map((item, index) => (
            <Link
              key={index}
              className="inline-flex items-center justify-center gap-2.5 px-2 py-2.5 relative flex-[0_0_auto]"
              to={item.path}
            >
              <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-sm tracking-[0] leading-[normal]">
                {item.label}
              </div>
            </Link>
          ))}
        </nav>
      </header>

      <nav className="flex w-full max-w-[1280px] items-start gap-2 relative">
        {breadcrumbItems.map((item, index) => (
          <div
            key={index}
            className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-normal text-xl tracking-[0] leading-[30px] whitespace-nowrap"
          >
            <span
              className={item.isActive ? "text-[#0096ff]" : "text-[#777777]"}
            >
              {item.label}
            </span>
            {index < breadcrumbItems.length - 1 && (
              <span className="text-[#444444]"> &gt;</span>
            )}
          </div>
        ))}
      </nav>

      <section className="flex flex-col items-start px-[59px] py-[67px] relative self-stretch w-full bg-[url(/img/frame-267.png)] bg-cover bg-[50%_50%]">
        <div className="flex flex-col w-full max-w-[972px] items-start gap-9 relative">
          <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#f1f1f1] text-[40px] tracking-[0] leading-[25px]">
            SOLUTIONS
          </h2>

          <h1 className="relative flex items-center justify-center self-stretch [font-family:'Poppins',Helvetica] font-semibold text-white text-[80px] tracking-[0] leading-[30px]">
            FINANCIAL TECH
          </h1>

          <p className="relative flex items-center justify-center w-full max-w-[962px] [font-family:'Poppins',Helvetica] font-medium text-white text-xl tracking-[0] leading-7">
            Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora torquent per conubia nostra, per
            inceptos himenaeos.
          </p>
        </div>
      </section>

      <main className="flex items-start justify-center gap-[26px] px-0 py-10 relative self-stretch w-full">
        <aside className="flex flex-col w-[211px] items-start gap-2 relative bg-white shadow-[0px_1px_4px_#0000001a]">
          <div className="relative w-full">
            <img
              className="absolute top-0 left-0 w-full h-[61px]"
              alt="Rectangle"
              src="/img/rectangle-347-6.svg"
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

          <nav className="flex flex-col w-full mt-[61px]">
            {businessUnits.map((unit, index) => (
              <Link
                key={index}
                className={`flex items-center gap-2.5 px-5 py-2.5 relative self-stretch w-full ${
                  unit.isActive
                    ? "bg-[#1a7faa] border-l-[3px] [border-left-style:solid]"
                    : "bg-white"
                }`}
                to={unit.path}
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
          <Card className="w-[1015px] bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a]">
            <CardContent className="pt-[33px] px-[26px] pb-[33px]">
              <div className="flex flex-col items-start gap-4">
                <h2 className="relative self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-xl tracking-[0] leading-4">
                  Overview
                </h2>

                <p className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#444444] text-sm tracking-[0] leading-[30px]">
                  At Stefanini, our Financial Technology services, branded as
                  Topaz, are designed to revolutionize the financial services
                  landscape through innovative solutions. We offer a range of
                  services that include digital banking, payment processing, and
                  risk management, all aimed at enhancing operational efficiency
                  and customer engagement. By leveraging advanced technologies
                  such as AI and blockchain, we help financial institutions
                  streamline their processes, reduce costs, and improve service
                  delivery.
                  <br />
                  <br />
                  Our approach focuses on creating customized solutions that
                  meet the unique needs of our clients in the financial sector.
                  We prioritize security and compliance, ensuring that our
                  clients can navigate the complexities of the financial world
                  with confidence. With our expertise in financial technology,
                  we empower organizations to embrace digital transformation and
                  stay competitive in an ever-evolving market.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};
