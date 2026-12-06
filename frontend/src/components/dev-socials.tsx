"use client";

import { useState, type ReactNode } from "react";
import { ArrowUpRight, Globe, Mail, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452H16.89v-5.569c0-1.328-.024-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.346V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.368-1.85 3.601 0 4.267 2.369 4.267 5.455v6.286zM5.337 7.433a2.066 2.066 0 110-4.132 2.066 2.066 0 010 4.132zM7.119 20.452H3.555V9h3.564v11.452z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2H21l-6.017 6.877L22 22h-5.561l-4.357-5.095L7.62 22H4.862l6.437-7.356L2 2h5.702l3.939 4.676L18.244 2zm-.968 18.347h1.531L6.87 3.566H5.227l12.049 16.781z" />
    </svg>
  );
}

type DevLink = {
  name: string;
  detail: string;
  href: string;
  icon: (props: { className?: string }) => ReactNode;
};

const devLinks: DevLink[] = [
  {
    name: "Nithilan",
    detail: "nithitsuki.com",
    href: "https://nithitsuki.com/",
    icon: Globe,
  },
  {
    name: "Lohit",
    detail: "lohitaksha.is-a.dev",
    href: "https://lohitaksha.is-a.dev/",
    icon: Globe,
  },
  {
    name: "Code Royale on X",
    detail: "@CodeRoyaleArena",
    href: "https://x.com/CodeRoyaleArena",
    icon: XIcon,
  },
  {
    name: "Lohit on LinkedIn",
    detail: "linkedin.com/in/lohitaksha-patary",
    href: "https://www.linkedin.com/in/lohitaksha-patary/",
    icon: LinkedInIcon,
  },
];

export function DevSocials() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={() => setOpen(true)}
        aria-label="Socials and contact"
        className="fixed right-4 bottom-4 z-40 gap-2 rounded-full bg-background/95 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/80"
      >
        <MessageCircle className="size-4" />
        <span className="hidden sm:inline">Socials</span>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Bugs, critics, ideas</DialogTitle>
            <DialogDescription>
              Found a bug or have feedback? Message the devs — we read everything.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-1">
            {devLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40">
                    <Icon className="size-4 text-muted-foreground" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{link.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {link.detail}
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground opacity-60 transition-opacity group-hover:opacity-100" />
                </a>
              );
            })}
          </div>

          <a
            href="mailto:patarylohitaksha06@gmail.com"
            className="flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Mail className="size-4 text-muted-foreground" />
            <span className="truncate">patarylohitaksha06@gmail.com</span>
          </a>
        </DialogContent>
      </Dialog>
    </>
  );
}
