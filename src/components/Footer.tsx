import Link from "next/link";
import { Logo } from "./Logo";
import { Twitter, Facebook, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { icon: <Twitter />, href: "#" },
    { icon: <Facebook />, href: "#" },
    { icon: <Linkedin />, href: "#" },
    { icon: <Instagram />, href: "#" },
  ];

  const footerLinks = [
    { title: "About Us", href: "#" },
    { title: "Contact", href: "#" },
    { title: "Privacy Policy", href: "#" },
    { title: "Terms of Service", href: "#" },
  ];

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <Logo />
            <p className="text-muted-foreground text-sm">
              Your bridge to better health, anytime, anywhere.
            </p>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="space-y-2">
              <h4 className="font-semibold">Quick Links</h4>
              <ul className="space-y-1">
                {footerLinks.map((link) => (
                  <li key={link.title}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {/* Additional footer sections can be added here */}
          </div>
        </div>
        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} LifeBridge. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            {socialLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {link.icon}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
