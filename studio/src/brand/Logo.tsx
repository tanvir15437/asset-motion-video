import React from "react";
import { Img, staticFile } from "remotion";

export const Logo: React.FC<{ readonly size: number; readonly style?: React.CSSProperties }> = ({
  size,
  style,
}) => (
  <Img
    src={staticFile("logo-tarikul.svg")}
    style={{ width: size, height: size, display: "block", ...style }}
  />
);
