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

const navigationItems = [
  { label: "Home", href: "/home" },
  { label: "Products", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Practices", href: "#" },
];

const businessUnits = [
  { label: "Financial Tech", href: "/financial-tech", active: false },
  { label: "Manufacturing", href: "/manufacturing", active: false },
  { label: "Marketing", href: "/marketing", active: false },
  { label: "Technology", href: "/technology", active: false },
  { label: "Data & Analytics", href: "/data-u38-analytics", active: false },
  { label: "Operations", href: "/operations", active: false },
  { label: "Cyber", href: "/cyber", active: true },
  { label: "Back - Office", href: "/back-office", active: false },
];

export const Cyber = () => {
  return (
    <div
      className="flex flex-col items-center bg-white"
      data-model-id="593:9078"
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
          {navigationItems.map((item, index) =>
            item.href === "/home" ? (
              <Link
                key={index}
                className="inline-flex items-center justify-center gap-2.5 px-2 py-2.5"
                to={item.href}
              >
                <div className="flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-sm tracking-[0] leading-[normal]">
                  {item.label}
                </div>
              </Link>
            ) : (
              <div
                key={index}
                className="inline-flex items-center justify-center gap-2.5 px-2 py-2.5 cursor-pointer"
              >
                <div className="flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-sm tracking-[0] leading-[normal]">
                  {item.label}
                </div>
              </div>
            ),
          )}
        </nav>
      </header>

      <div className="flex w-full max-w-[1280px] items-start gap-2 px-10">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink className="[font-family:'Poppins',Helvetica] font-normal text-[#0096ff] text-xl tracking-[0] leading-[30px]">
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="[font-family:'Poppins',Helvetica] font-normal text-[#444444] text-xl tracking-[0] leading-[30px]">
              &gt;
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink className="[font-family:'Poppins',Helvetica] font-normal text-[#0096ff] text-xl tracking-[0] leading-[30px]">
                Products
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

      <section className="flex flex-col items-start px-[59px] py-[67px] w-full bg-[url(/img/frame-260.png)] bg-cover bg-[50%_50%]">
        <div className="flex flex-col w-full max-w-[972px] items-start gap-9">
          <h2 className="flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#f1f1f1] text-[40px] tracking-[0] leading-[25px]">
            SOLUTIONS
          </h2>

          <h1 className="flex items-center justify-center self-stretch [font-family:'Poppins',Helvetica] font-semibold text-white text-[80px] tracking-[0] leading-[30px]">
            CYBER
          </h1>

          <p className="flex items-center justify-center w-full max-w-[962px] [font-family:'Poppins',Helvetica] font-medium text-white text-xl tracking-[0] leading-7">
            Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora torquent per conubia nostra, per
            inceptos himenaeos.
          </p>
        </div>
      </section>

      <main className="flex items-start justify-center gap-[26px] px-10 py-10 w-full">
        <aside className="flex flex-col w-[211px] items-start gap-2 bg-white shadow-[0px_1px_4px_#0000001a]">
          <div className="relative w-full h-[61px]">
            <img
              className="absolute top-0 left-0 w-full h-[61px]"
              alt="Rectangle"
              src="/img/rectangle-347.svg"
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
                className={`flex items-center gap-2.5 px-5 py-2.5 w-full ${
                  unit.active
                    ? "bg-[#1a7faa] border-l-[3px] border-l-solid"
                    : "bg-white"
                }`}
                to={unit.href}
              >
                <div
                  className={`${
                    unit.active ? "mt-[-3.00px]" : "mt-[-1.00px]"
                  } ${
                    unit.active
                      ? "font-medium text-white"
                      : "font-normal text-[#444444]"
                  } flex items-center justify-center w-fit [font-family:'Poppins',Helvetica] text-sm tracking-[0] leading-[normal]`}
                >
                  {unit.label}
                </div>
              </Link>
            ))}
          </nav>
        </aside>

        <div className="inline-flex flex-col items-start gap-[42px]">
          <Card className="w-[1012px] bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a]">
            <CardContent className="pt-[33px] px-[26px] pb-[33px]">
              <div className="flex flex-col items-start gap-4">
                <h2 className="self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#444444] text-xl tracking-[0] leading-4">
                  Overview
                </h2>

                <p className="self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#444444] text-sm tracking-[0] leading-[30px]">
                  At Stefanini, our Cyber Defense Services are designed to help
                  organizations mitigate the impact of security incidents and
                  proactively identify vulnerabilities. We offer a comprehensive
                  suite of services, including incident response, threat
                  intelligence, penetration testing, and ethical hacking,
                  ensuring that businesses can effectively manage and respond to
                  cyber threats. Our team of experts works diligently to enhance
                  threat detection capabilities and safeguard critical assets.
                  <br />
                  <br />
                  In addition to our Cyber Defense Services, we provide Managed
                  Security Services that offer 24/7 monitoring and rapid
                  response to potential threats. Our approach includes real-time
                  monitoring, vulnerability assessments, and incident analysis,
                  empowering clients to strengthen their cybersecurity posture.
                  By leveraging advanced technologies and expert insights, we
                  help organizations navigate the complex cybersecurity
                  landscape and protect their valuable information assets.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};
