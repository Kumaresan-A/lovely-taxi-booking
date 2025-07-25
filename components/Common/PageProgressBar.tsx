"use client";

import { AppProgressBar as ProgressBar } from "next-nprogress-bar";

interface IPageProgressBarProps {
  height?: string;
  color?: string;
  showSpinner?: boolean;
}

const PageProgressBar: React.FC<IPageProgressBarProps> = ({
  height = "3px",
  color = "#EF4543",
  showSpinner = false,
}) => {
  return (
    <ProgressBar
      height={height}
      color={color}
      options={{ showSpinner }}
      shallowRouting
    />
  );
};

export default PageProgressBar;
