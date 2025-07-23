'use client';

import NextLink, { LinkProps as NextLinkProps } from 'next/link';
import { ReactNode } from 'react';

interface LinkProps extends Omit<NextLinkProps, 'passHref' | 'onClick'> {
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function Link({
  children,
  className = '',
  onClick,
  ...props
}: LinkProps) {
  return (
    <NextLink
      className={className}
      onClick={onClick}
      {...props}
    >
      {children}
    </NextLink>
  );
}
