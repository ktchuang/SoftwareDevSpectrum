import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import DimensionalSpectrum from "./DimSpectrum";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <DimensionalSpectrum />
  </StrictMode>
);
