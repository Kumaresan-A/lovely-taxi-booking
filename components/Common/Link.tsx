"use client";

import type { LinkProps } from "next/link";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type {
  HTMLAttributeAnchorTarget,
  ReactNode} from "react";
import React, {
  forwardRef,
  useMemo,
} from "react";

import { useIsBrowser } from "../../hooks/useIsBrowser";
import { removeHash, removeQueryParams } from "../../lib/helpers/route.helpers";

import { ClientSuspense } from "./ClientSuspense";

export interface ILinkProps extends LinkProps {
  children?: ReactNode;
  id?: string;
  className?: string;
  rel?: string;
  target?: HTMLAttributeAnchorTarget;
  dangerouslySetInnerHTML?: { __html: string };
  onMouseLeave?: (
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => void;
  shallow?: boolean;
  isCompare?: boolean;
  isPaginationLink?: boolean;
  ariaLabel?: string;
}

const InnerLink = forwardRef<HTMLAnchorElement, ILinkProps>((props, ref) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isBrowser = useIsBrowser();
  const asPath =
    pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");

  const {
    href,
    id,
    children,
    passHref = false,
    as,
    target: targetValue,
    dangerouslySetInnerHTML,
    onMouseEnter,
    onMouseLeave,
    className,
    shallow,
    isCompare = true,
    onClick,
    ariaLabel,
    isPaginationLink = false,
  } = props;

  const { pageUrl, target, isSamePage } = useMemo(() => {
    const filteredHref = isBrowser ? removeQueryParams(href.toString()) : href;
    const filteredAsPath = isBrowser
      ? removeQueryParams(removeHash(asPath))
      : removeHash(asPath);
    const samePageCheck =
      !isPaginationLink && filteredHref === filteredAsPath && isCompare;
    return {
      pageUrl: samePageCheck ? "#" : href,
      target: samePageCheck ? "_self" : targetValue,
      isSamePage: samePageCheck,
    };
  }, [asPath, href, isBrowser, isCompare, targetValue, isPaginationLink]);

  return (
    <Link
      href={pageUrl}
      passHref={passHref}
      {...(as && { as })}
      {...(target && { target })}
      {...(isSamePage && { replace: true })}
      {...(id && { id })}
      {...(ref && { ref })}
      {...(className && { className })}
      {...(dangerouslySetInnerHTML && { dangerouslySetInnerHTML })}
      {...(onClick && { onClick })}
      {...(onMouseLeave && { onMouseLeave })}
      {...(onMouseEnter && { onMouseEnter })}
      {...(shallow && { shallow: shallow || href === asPath })}
      {...(ariaLabel && { "aria-label": ariaLabel })}
    >
      {children}
    </Link>
  );
});

const CustomLink = forwardRef<HTMLAnchorElement, ILinkProps>((props, ref) => {
  return (
    <ClientSuspense>
      <InnerLink {...props} ref={ref} />
    </ClientSuspense>
  );
});

export default CustomLink;
