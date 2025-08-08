import React from "react";
import Lightning from './Lightning';

const BackgroundLightning = () => (
  <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none">
    <Lightning
      hue={360}
      xOffset={0}
      speed={0.5}
      intensity={0.1}
      size={1.3}
      saturation={0.2}
      value={0.2}
    />
  </div>
);

export default BackgroundLightning;