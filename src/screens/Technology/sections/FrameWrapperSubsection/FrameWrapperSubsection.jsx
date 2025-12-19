import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../../../components/ui/breadcrumb";

const breadcrumbItems = [
  { label: "Home", href: "#", isActive: false },
  { label: "Products", href: "#", isActive: false },
  { label: "SophieX", href: "#", isActive: true },
];

export const FrameWrapperSubsection = () => {
  return (
    <nav className="flex w-full items-center px-10 py-0">
      <Breadcrumb>
        <BreadcrumbList className="flex items-center gap-2">
          {breadcrumbItems.map((item, index) => (
            <React.Fragment key={index}>
              <BreadcrumbItem>
                {item.isActive ? (
                  <BreadcrumbPage className="[font-family:'Poppins',Helvetica] font-normal text-[#777777] text-xl tracking-[0] leading-[30px]">
                    {item.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    href={item.href}
                    className="[font-family:'Poppins',Helvetica] font-normal text-[#0096ff] text-xl tracking-[0] leading-[30px] hover:text-[#0096ff]"
                  >
                    {item.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {index < breadcrumbItems.length - 1 && (
                <BreadcrumbSeparator className="[font-family:'Poppins',Helvetica] font-normal text-[#444444] text-xl tracking-[0] leading-[30px]">
                  &gt;
                </BreadcrumbSeparator>
              )}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </nav>
  );
};
