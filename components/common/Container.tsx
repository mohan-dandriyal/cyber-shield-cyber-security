import type { ReactNode } from "react";

export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`site-container mx-auto w-full max-w-[1366px] px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}
