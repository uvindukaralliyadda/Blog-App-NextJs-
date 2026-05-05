"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Breadcrumbs = () => {
  const pathname = usePathname(); // e.g. /portfolio/illustrations
  const pathSegments = pathname.split("/").filter(Boolean);

  return (
    <div style={{ marginBottom: "20px" }}>
      <Link href="/">Home</Link>

      {pathSegments.map((segment, index) => {
        const href = "/" + pathSegments.slice(0, index + 1).join("/");

        return (
          <span key={href}>
            {" / "}
            <Link href={href}>
              {segment.charAt(0).toUpperCase() + segment.slice(1)}
            </Link>
          </span>
        );
      })}
    </div>
  );
};

export default Breadcrumbs;