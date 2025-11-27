"use client";

import { Button } from "@heroui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const HeaderAuthBtn = () => {
  const pathname = usePathname();
  const isSignIn = pathname?.includes("sign-in");

  return (
    <Button asChild className="rounded-md bg-white text-default-foreground hover:bg-white/70" variant="tertiary">
      <Link href={isSignIn ? "/sign-up" : "/sign-in"}>
        {isSignIn ? "Sign Up" : "Sign In"}
      </Link>
    </Button>
  );
};

export default HeaderAuthBtn;
