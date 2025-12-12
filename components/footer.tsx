import Link from "next/link";
import Image from "next/image";
import { Chrome, Github, Mail, Heart, ExternalLink } from "lucide-react";

const footerLinks = [
  {
    label: "Chrome Store",
    href: "https://chromewebstore.google.com/detail/fldinfajgbahlbnnaimpgofhgbcmjdhp",
    icon: Chrome,
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/AntoniosCG7/ProductiTube",
    icon: Github,
    external: true,
  },
  {
    label: "Support",
    href: "mailto:productitubesupport@gmail.com",
    icon: Mail,
    external: false,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/icon128.png"
              alt="ProductiTube"
              width={32}
              height={32}
              className="rounded-lg transition-all duration-200 group-hover:scale-110 group-hover:rotate-3"
            />
            <div>
              <div className="font-semibold transition-colors group-hover:text-primary">
                ProductiTube
              </div>
              <div className="text-xs text-muted-foreground">
                Your YouTube, Your Rules
              </div>
            </div>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-all duration-200 hover:-translate-y-0.5 group"
              >
                <link.icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                <span>{link.label}</span>
                {link.external && (
                  <ExternalLink className="h-3 w-3 opacity-50 group-hover:opacity-100 transition-opacity" />
                )}
              </Link>
            ))}
          </div>

          <div className="text-sm text-muted-foreground flex items-center gap-1">
            Made with{" "}
            <Heart className="h-4 w-4 text-primary fill-primary animate-pulse" />{" "}
            for productivity
          </div>
        </div>
      </div>
    </footer>
  );
}
