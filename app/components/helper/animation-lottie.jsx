"use client"

import dynamic from "next/dynamic";

// Load lottie-react only on the client to avoid server-side evaluation.
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const AnimationLottie = ({ animationPath, width }) => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationPath,
    style: { width: width || "95%" },
  };

  return <Lottie {...defaultOptions} />;
};

export default AnimationLottie;