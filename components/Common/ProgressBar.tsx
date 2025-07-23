'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { useEffect } from 'react';

// Configure NProgress
NProgress.configure({
  minimum: 0.3,
  easing: 'ease',
  speed: 300,
  showSpinner: false,
  template: `
    <div class="bar" role="bar" style="background: #3b82f6; height: 3px;">
      <div class="peg" style="box-shadow: 0 0 10px #3b82f6, 0 0 5px #3b82f6;"></div>
    </div>
  `,
});

export default function ProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Start progress bar when route changes start
    NProgress.start();

    // Complete progress bar when route changes complete
    const timer = setTimeout(() => {
      NProgress.done();
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  return null;
}
