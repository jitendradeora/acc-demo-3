"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  AtSign,
  type LucideIcon,
} from "lucide-react";

const XIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
  </svg>
);

// Map icon names from WordPress to Lucide components
const iconMap: Record<string, LucideIcon> = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
  threads: AtSign,
};

export const SocialIcon = ({ name, size }: { name: string; size: number }) => {
  if (name === "twitter") return <XIcon size={size} />;
  const Icon = iconMap[name];
  return Icon ? <Icon size={size} /> : null;
};

interface FooterLink {
  title: string;
  url: string;
  target: string;
}

interface FooterLinkSection {
  title: string;
  links: FooterLink[];
}

interface FooterContactInfo {
  title: string;
  address: string;
  phone: string;
  email: string;
}

interface FooterAboutSection {
  title: string;
  description: string;
}

interface FooterSocialLink {
  iconName: string;
  url: string;
}

interface FooterCopyright {
  text: string;
  links: FooterLink[];
}

interface FooterProps {
  contactInfo?: FooterContactInfo;
  programs?: FooterLinkSection;
  joinUs?: FooterLinkSection;
  quickLinks?: FooterLinkSection;
  about?: FooterAboutSection;
  socialLinks?: FooterSocialLink[];
  copyright?: FooterCopyright;
}

export const Footer = ({
  contactInfo,
  programs,
  joinUs,
  quickLinks,
  about,
  socialLinks,
  copyright,
}: FooterProps) => {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="on-purple bg-club-purple text-white">
      <div className="star-strip" aria-hidden="true" />
      <div className="container max-w-7xl mx-auto px-4 md:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.4fr] gap-x-12 gap-y-10 mb-12">
          {/* About / Brand Section */}
          {about && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <div className="flex flex-col">
                  <span className="font-headline font-extrabold text-2xl leading-normal">
                    {about.title}
                  </span>
                </div>
              </div>
              <p className="text-white/85 leading-8 text-[0.9375rem] max-w-md">
                {about.description}
              </p>
              {socialLinks && socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social, i) => {
                    const name = social.iconName.toLowerCase();
                    const IconComponent = iconMap[name];
                    if (!IconComponent && name !== "twitter") return null;
                    return (
                      <a
                        key={i}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 shrink-0 rounded-lg bg-white/12 flex items-center justify-center hover:bg-club-blue hover:text-primary transition-colors"
                      >
                        {name === "twitter" ? (
                          <XIcon size={17} />
                        ) : (
                          <IconComponent size={17} />
                        )}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Quick Links */}
          {quickLinks && quickLinks.links.length > 0 && (
            <div>
              <h3 className="text-lg font-bold mb-5 flex items-center gap-2.5">
                <span className="khatim bg-club-blue" />
                {quickLinks.title}
              </h3>
              <ul className="flex flex-col gap-3 text-white/85 text-[0.9375rem]">
                {quickLinks.links.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.url}
                      target={link.target}
                      className="hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Join Us */}
          {joinUs && joinUs.links.length > 0 && (
            <div>
              <h3 className="text-lg font-bold mb-5 flex items-center gap-2.5">
                <span className="khatim bg-club-blue" />
                {joinUs.title}
              </h3>
              <ul className="flex flex-col gap-3 text-white/85 text-[0.9375rem]">
                {joinUs.links.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.url}
                      target={link.target}
                      className="hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contact Info */}
          {contactInfo && (
            <div>
              <h3 className="text-lg font-bold mb-5 flex items-center gap-2.5">
                <span className="khatim bg-club-blue" />
                {contactInfo.title}
              </h3>
              <ul className="flex flex-col gap-3 text-white/85 text-[0.9375rem]">
                {contactInfo.address && (
                  <li className="flex items-start gap-3">
                    <MapPin size={18} className="shrink-0 text-club-blue" />
                    <span>{contactInfo.address}</span>
                  </li>
                )}
                {contactInfo.phone && (
                  <li className="flex items-center gap-3">
                    <Phone size={18} className="shrink-0 text-club-blue" />
                    <span dir="ltr">{contactInfo.phone}</span>
                  </li>
                )}
                {contactInfo.email && (
                  <li className="flex items-center gap-3">
                    <Mail size={18} className="shrink-0 text-club-blue" />
                    <span>{contactInfo.email}</span>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/80">
          {copyright?.text && <p>{copyright.text}</p>}
          {copyright?.links && copyright.links.length > 0 && (
            <div className="flex gap-6">
              {copyright.links.map((link, i) => (
                <Link
                  key={i}
                  href={link.url}
                  target={link.target}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 left-8 z-50 bg-club-blue hover:bg-white text-primary p-3.5 rounded-lg shadow-xl transition-colors duration-300 flex items-center gap-2 group cursor-pointer"
          aria-label="العودة للأعلى"
        >
          <ArrowUp
            size={20}
            className="group-hover:-translate-y-1 transition-transform"
          />
        </button>
      )}
    </footer>
  );
};
