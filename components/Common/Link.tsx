"use client";

import NextLink, { LinkProps as NextLinkProps } from "next/link";
import { useRouter } from "next/navigation";
import React, { useTransition } from "react";

interface CustomLinkProps extends NextLinkProps {
  children: React.ReactNode;
  className?: string;
}

const progressBarRef =
  typeof window !== "undefined"
    ? (window as any).__GLOBAL_PROGRESS_BAR__
    : null;

const Link: React.FC<CustomLinkProps> = ({
  href,
  children,
  className,
  ...props
}) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    if (progressBarRef && progressBarRef.start) progressBarRef.start();
    startTransition(() => {
      router.push(href.toString());
      if (progressBarRef && progressBarRef.done) progressBarRef.done();
    });
  };

  return (
    <NextLink
      href={href}
      {...props}
      className={className}
      onClick={handleClick}
    >
      {children}
    </NextLink>
  );
};

export default Link;
