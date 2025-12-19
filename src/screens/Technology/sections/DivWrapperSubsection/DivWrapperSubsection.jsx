import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "../../../../components/ui/breadcrumb";

export const DivWrapperSubsection = () => {
  return (
    <section className="flex flex-col items-center w-full">
      <div className="flex flex-col w-full max-w-[1280px] min-h-[464px] items-start px-12 py-16 bg-[url(/img/frame-234.png)] bg-cover bg-center">
        <div className="flex flex-col w-full max-w-[809.47px] items-start gap-9">
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="#"
                  className="text-white hover:text-white/80"
                >
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-white" />
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="#"
                  className="text-white hover:text-white/80"
                >
                  Products
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-white" />
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="#"
                  className="text-white hover:text-white/80"
                >
                  SophieX
                </BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <h2 className="self-stretch [font-family:'Poppins',Helvetica] font-semibold text-[#f1f1f1] text-[40px] tracking-[0] leading-[25px]">
            SOLUTIONS
          </h2>

          <h1 className="self-stretch [font-family:'Poppins',Helvetica] font-semibold text-white text-[80px] tracking-[0] leading-[30px]">
            TECHNOLOGY
          </h1>

          <p className="w-full max-w-[801.15px] [font-family:'Poppins',Helvetica] font-medium text-white text-xl tracking-[0] leading-7">
            Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora torquent per conubia nostra, per
            inceptos himenaeos.
          </p>
        </div>
      </div>
    </section>
  );
};
