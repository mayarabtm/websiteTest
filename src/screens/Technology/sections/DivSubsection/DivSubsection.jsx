import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../../components/ui/tabs";

const businessUnits = [
  { label: "Financial Tech", path: "/financial-tech" },
  { label: "Manufacturing", path: "/manufacturing" },
  { label: "Marketing", path: "/marketing" },
  { label: "Technology", path: "/technology", active: true },
  { label: "Data & Analytics", path: "/data-u38-analytics" },
  { label: "Operations", path: "/operations" },
  { label: "Cyber", path: "/cyber" },
  { label: "Back - Office", path: "/back-office" },
];

const tabItems = [
  { label: "Business Challanges", value: "business-challenges" },
  { label: "Capabilities", value: "capabilities" },
  { label: "Outcomes", value: "outcomes" },
  { label: "Cases", value: "cases" },
  { label: "Resources", value: "resources" },
  { label: "StefView", value: "stefview" },
];

const digitalSolutions = [
  { name: "AI First - DWS", gradient: "conic" },
  { name: "SophieX", gradient: "conic" },
  { name: "4Agent", gradient: "linear" },
  { name: "AuditMatic", gradient: "conic" },
  { name: "SAITA", gradient: "conic" },
  { name: "KnowledgeMAX", gradient: "conic" },
];

export const DivSubsection = () => {
  return (
    <section className="flex items-start justify-center gap-[26px] px-0 py-10 w-full">
      <aside className="flex flex-col w-[211px] items-start gap-2 bg-white shadow-[0px_1px_4px_#0000001a]">
        <div className="relative w-full h-[61px]">
          <img
            className="absolute top-0 left-0 w-full h-[61px]"
            alt="Rectangle"
            src="/img/rectangle-347-7.svg"
          />
          <img
            className="absolute top-0 left-0 w-full h-[61px]"
            alt="Rectangle"
            src="/img/rectangle-348-7.png"
          />
          <h2 className="absolute top-4 left-7 h-6 flex items-center justify-center [font-family:'Poppins',Helvetica] font-medium text-white text-base tracking-[0] leading-[normal]">
            Business Units
          </h2>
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
              to={unit.path}
            >
              <div
                className={`${
                  unit.active
                    ? "mt-[-3.00px] font-medium text-white"
                    : "mt-[-1.00px] font-normal text-[#444444]"
                } flex items-center justify-center w-fit [font-family:'Poppins',Helvetica] text-sm tracking-[0] leading-[normal]`}
              >
                {unit.label}
              </div>
            </Link>
          ))}
        </nav>
      </aside>

      <main className="inline-flex flex-col items-start gap-[42px]">
        <Tabs defaultValue="business-challenges" className="w-full">
          <TabsList className="inline-flex items-center h-auto bg-transparent p-0 gap-0">
            {tabItems.map((tab, index) => (
              <TabsTrigger
                key={index}
                value={tab.value}
                className="inline-flex items-start gap-2.5 px-[30px] py-2.5 border-b-4 border-[#e0e0e0] data-[state=active]:border-[#1a7faa] rounded-none bg-transparent data-[state=active]:bg-transparent shadow-none"
              >
                <span className="font-normal text-[#444444] data-[state=active]:font-semibold data-[state=active]:text-[#1e8dca] mt-[-4.00px] [font-family:'Poppins',Helvetica] text-base tracking-[0] leading-[normal]">
                  {tab.label}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent
            value="business-challenges"
            className="flex flex-col w-[1012px] items-start gap-8 mt-[42px]"
          >
            <div className="flex flex-col w-full gap-8">
              <Card className="w-full bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a] border-0">
                <CardContent className="p-[26px] flex flex-col gap-4">
                  <h3 className="[font-family:'Poppins',Helvetica] font-medium text-[#444444] text-xl tracking-[0] leading-4">
                    Digital Service Desk
                  </h3>
                  <p className="[font-family:'Poppins',Helvetica] font-normal text-[#444444] text-sm tracking-[0] leading-[30px]">
                    Embracing an adaptable infrastructure starts with the people
                    who make your enterprise great. More and more, businesses
                    rely on a distributed workforce and hybridized work
                    environments. In this environment, building a centralized
                    digital service platform is key to enabling fast-acting
                    support and better business outcomes.
                    <br />
                    <br />
                    Our global network and digital service desk allow us to
                    provide employee support anytime, from any location. We
                    enable self-service automation with Stefanini Artificial
                    Intelligence (SAI) enabled virtual assistants across a
                    variety of industry verticals and heightened end-user
                    experience quality and efficiency with our Innovation
                    Workplace Squads.
                  </p>
                </CardContent>
              </Card>

              <Card className="w-full bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a] border-0">
                <CardContent className="p-[26px] flex flex-col gap-8">
                  <h3 className="[font-family:'Poppins',Helvetica] font-medium text-[#444444] text-xl tracking-[0] leading-4">
                    Our Digital Solutions
                  </h3>

                  <div className="flex flex-wrap items-start gap-[40px_34px]">
                    {digitalSolutions.map((solution, index) => (
                      <div
                        key={index}
                        className={`relative w-[248px] h-[114px] bg-white rounded-[10px] border-[none] shadow-[0px_0px_4px_#00000040] before:content-[''] before:absolute before:inset-0 before:p-[3px] before:rounded-[10px] ${
                          solution.gradient === "conic"
                            ? "before:[background:conic-gradient(from_180deg_at_50%_50%,rgba(1,0,54,1)_0%,rgba(31,142,204,1)_100%)]"
                            : "before:[background:linear-gradient(180deg,rgba(1,0,54,1)_0%,rgba(31,142,204,1)_100%)]"
                        } before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none flex items-center justify-center`}
                      >
                        <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#000035] text-xl tracking-[0] leading-4 whitespace-nowrap">
                          {solution.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent
            value="capabilities"
            className="flex flex-col w-[1012px] items-start gap-8 mt-[42px]"
          >
            <div className="w-full h-[400px] flex items-center justify-center bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a]">
              <p className="text-[#444444]">Capabilities content</p>
            </div>
          </TabsContent>

          <TabsContent
            value="outcomes"
            className="flex flex-col w-[1012px] items-start gap-8 mt-[42px]"
          >
            <div className="w-full h-[400px] flex items-center justify-center bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a]">
              <p className="text-[#444444]">Outcomes content</p>
            </div>
          </TabsContent>

          <TabsContent
            value="cases"
            className="flex flex-col w-[1012px] items-start gap-8 mt-[42px]"
          >
            <div className="w-full h-[400px] flex items-center justify-center bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a]">
              <p className="text-[#444444]">Cases content</p>
            </div>
          </TabsContent>

          <TabsContent
            value="resources"
            className="flex flex-col w-[1012px] items-start gap-8 mt-[42px]"
          >
            <div className="w-full h-[400px] flex items-center justify-center bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a]">
              <p className="text-[#444444]">Resources content</p>
            </div>
          </TabsContent>

          <TabsContent
            value="stefview"
            className="flex flex-col w-[1012px] items-start gap-8 mt-[42px]"
          >
            <div className="w-full h-[400px] flex items-center justify-center bg-white rounded-[10px] shadow-[2px_2px_19px_#0604a91a]">
              <p className="text-[#444444]">StefView content</p>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </section>
  );
};
