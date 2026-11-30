"use client"

import type { ReactNode } from 'react';

/* Animation removed on purpose: these components previously wrapped rows in
   framer-motion (staggered fade/slide on every table under Transaction,
   Master Data and Report). They now render plain table elements while
   keeping the same props/API so no call site needs to change. */

// ====== Table Wrapper ======

interface AnimatedTableWrapperProps {
  children: ReactNode;
  className?: string;
}

const AnimatedTableWrapper = ({ children, className }: AnimatedTableWrapperProps) => {
  return (
    <div className={className}>
      {children}
    </div>
  );
};

// ====== Table Body ======

interface AnimatedTableBodyProps {
  children: ReactNode;
  className?: string;
}

const AnimatedTableBody = ({ children, className }: AnimatedTableBodyProps) => {
  return (
    <tbody className={className}>
      {children}
    </tbody>
  );
};

// ====== Table Row ======

interface AnimatedTableRowProps {
  children: ReactNode;
  className?: string;
  index: number;
}

const AnimatedTableRow = ({ children, className }: AnimatedTableRowProps) => {
  return (
    <tr className={className}>
      {children}
    </tr>
  );
};

// ====== Exports ======

export { AnimatedTableWrapper, AnimatedTableBody, AnimatedTableRow };
