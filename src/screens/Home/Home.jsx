import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "../../components/ui/card";

const navigationItems = [
  { label: "Home", href: "/home", active: true },
  { label: "Products", href: "#", active: false },
  { label: "Blog", href: "#", active: false },
  { label: "Practices", href: "#", active: false },
];

const categoryCards = [
  {
    id: 1,
    title: "FINANCIAL TECH",
    image: "/img/rectangle-159.png",
    color: "bg-[#59c1a9]",
    href: "/financial-tech",
  },
  {
    id: 2,
    title: "MANUFACTURING",
    image: "/img/rectangle-311.png",
    color: "bg-[#7856a3]",
    href: "#",
  },
  {
    id: 3,
    title: "MARKETING",
    image: "/img/rectangle-314.png",
    color: "bg-[#f16b7a]",
    href: "#",
  },
  {
    id: 4,
    title: "TECHNOLOGY",
    image: "/img/rectangle-319.png",
    color: "bg-[#0cbae3]",
    href: "#",
  },
  {
    id: 5,
    title: "DATA & ANALYTICS",
    image: "/img/rectangle-320.png",
    color: "bg-[#3657a6]",
    href: "#",
  },
  {
    id: 6,
    title: "OPERATIONS",
    image: "/img/rectangle-321.png",
    color: "bg-[#41517b]",
    href: "#",
  },
  {
    id: 7,
    title: "CYBER",
    image: "/img/rectangle-327.png",
    color: "bg-[#2e91cf]",
    href: "#",
  },
  {
    id: 8,
    title: "BACK - OFFICE",
    image: "/img/rectangle-328.png",
    color: "bg-black",
    href: "#",
  },
];

export const Home = () => {
  return (
    <div
      className="flex flex-col items-center relative bg-white"
      data-model-id="593:7547"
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
          {navigationItems.map((item, index) => (
            <Link
              key={index}
              className="inline-flex items-center justify-center gap-2.5 px-2 py-2.5"
              to={item.href}
            >
              <div
                className={`relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] text-sm tracking-[0] leading-[normal] ${
                  item.active
                    ? "font-semibold text-[#1a7faa]"
                    : "font-medium text-[#444444]"
                }`}
              >
                {item.label}
              </div>
            </Link>
          ))}
        </nav>
      </header>

      <section className="flex flex-col min-h-[418px] items-start gap-2.5 px-[153px] py-0 relative self-stretch w-full bg-[url(/img/frame-200.png)] bg-cover bg-[50%_50%]">
        <div className="flex flex-col w-[528px] min-h-[218px] items-start justify-center relative">
          <div className="flex items-center justify-around relative self-stretch w-full flex-[0_0_auto]">
            <h1 className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-normal text-[#444444] text-[50px] tracking-[0] leading-[65px]">
              <span className="[font-family:'Poppins',Helvetica] font-normal text-[#444444] text-[50px] tracking-[0] leading-[65px]">
                Welcome to the
              </span>
              <span className="font-medium"> </span>
              <span className="font-semibold">Global Tech Office</span>
            </h1>
          </div>

          <div className="flex w-[519px] items-center justify-around px-0 py-2.5 relative flex-[0_0_auto]">
            <p className="relative flex items-center justify-center w-[527px] mt-[-1.00px] mr-[-8.00px] [font-family:'Poppins',Helvetica] font-normal text-[#444444] text-base tracking-[0] leading-[normal]">
              Supporting innovation across all groups and verticals at
              Stefanini.
            </p>
          </div>
        </div>
      </section>

      <section className="flex min-h-[71px] items-center justify-center gap-2.5 px-[358px] py-[18px] relative self-stretch w-full bg-[linear-gradient(90deg,rgba(120,86,163,1)_0%,rgba(0,122,130,1)_100%)]">
        <p className="relative flex items-center justify-center w-fit ml-[-127.50px] mr-[-127.50px] [font-family:'Poppins',Helvetica] font-normal text-white text-xl tracking-[0] leading-[normal]">
          <span className="font-medium">
            Explore, compare, and find the perfect{" "}
          </span>
          <span className="[font-family:'Poppins',Helvetica] font-normal text-white text-xl tracking-[0]">
            solution
          </span>
          <span className="font-medium">
            {" "}
            for you, your team and customers.
          </span>
        </p>
      </section>

      <section className="inline-flex flex-wrap items-center justify-center gap-[63px_63px] px-0 py-8 relative flex-[0_0_auto]">
        {categoryCards.slice(0, 3).map((card) => {
          const CardWrapper = card.href !== "#" ? Link : "div";
          return (
            <CardWrapper
              key={card.id}
              className="flex w-[357px] min-h-[205px] items-center justify-center gap-2.5 relative bg-white rounded shadow-[2px_2px_19px_#0604a91a]"
              {...(card.href !== "#" ? { to: card.href } : {})}
            >
              <Card className="relative w-[359px] min-h-[205px] mr-[-2.00px] border-0 shadow-none">
                <CardContent className="p-0 relative w-full h-full">
                  <img
                    className="absolute left-5 top-0 w-[337px] h-[132px] object-cover"
                    alt={card.title}
                    src={card.image}
                  />
                  <div
                    className={`absolute left-0 top-0 w-5 h-[205px] ${card.color} rounded-[4px_0px_0px_4px]`}
                  />
                  <div className="absolute top-[154px] left-[39px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-semibold text-[#444444] text-xl tracking-[0] leading-[normal]">
                    {card.title}
                  </div>
                </CardContent>
              </Card>
            </CardWrapper>
          );
        })}
      </section>

      <section className="inline-flex flex-wrap items-center justify-center gap-[63px_63px] px-0 py-8 relative flex-[0_0_auto]">
        {categoryCards.slice(3, 6).map((card) => {
          const CardWrapper = card.href !== "#" ? Link : "div";
          return (
            <CardWrapper
              key={card.id}
              className="flex w-[357px] min-h-[205px] items-center justify-center gap-2.5 relative bg-white rounded shadow-[2px_2px_19px_#0604a91a]"
              {...(card.href !== "#" ? { to: card.href } : {})}
            >
              <Card className="relative w-[359px] min-h-[205px] mr-[-2.00px] border-0 shadow-none">
                <CardContent className="p-0 relative w-full h-full">
                  <img
                    className="absolute left-5 top-0 w-[337px] h-[132px] object-cover"
                    alt={card.title}
                    src={card.image}
                  />
                  <div
                    className={`absolute left-0 top-0 w-5 h-[205px] ${card.color} rounded-[4px_0px_0px_4px]`}
                  />
                  <div className="absolute top-[154px] left-[39px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-semibold text-[#444444] text-xl tracking-[0] leading-[normal]">
                    {card.title}
                  </div>
                </CardContent>
              </Card>
            </CardWrapper>
          );
        })}
      </section>

      <section className="inline-flex flex-wrap items-center justify-center gap-[63px_63px] px-0 py-8 relative flex-[0_0_auto]">
        {categoryCards.slice(6, 8).map((card) => {
          const CardWrapper = card.href !== "#" ? Link : "div";
          return (
            <CardWrapper
              key={card.id}
              className="flex w-[357px] min-h-[205px] items-center justify-center gap-2.5 relative bg-white rounded shadow-[2px_2px_19px_#0604a91a]"
              {...(card.href !== "#" ? { to: card.href } : {})}
            >
              <Card className="relative w-[359px] min-h-[205px] mr-[-2.00px] border-0 shadow-none">
                <CardContent className="p-0 relative w-full h-full">
                  <img
                    className="absolute left-5 top-0 w-[337px] h-[132px] object-cover"
                    alt={card.title}
                    src={card.image}
                  />
                  <div
                    className={`absolute left-0 top-0 w-5 h-[205px] ${card.color} rounded-[4px_0px_0px_4px]`}
                  />
                  <div className="absolute top-[154px] left-[39px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-semibold text-[#444444] text-xl tracking-[0] leading-[normal]">
                    {card.title}
                  </div>
                </CardContent>
              </Card>
            </CardWrapper>
          );
        })}
      </section>
    </div>
  );
};
