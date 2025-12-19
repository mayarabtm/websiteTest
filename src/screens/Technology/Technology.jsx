import React from "react";
import { DivSubsection } from "./sections/DivSubsection";
import { DivWrapperSubsection } from "./sections/DivWrapperSubsection";
import { FrameSubsection } from "./sections/FrameSubsection";
import { FrameWrapperSubsection } from "./sections/FrameWrapperSubsection";

export const Technology = () => {
  return (
    <main
      className="flex flex-col items-center w-full bg-white"
      data-model-id="593:7962"
    >
      <FrameSubsection />
      <FrameWrapperSubsection />
      <DivWrapperSubsection />
      <DivSubsection />
    </main>
  );
};
