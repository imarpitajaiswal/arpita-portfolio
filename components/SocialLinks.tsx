import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaMedium, FaXTwitter } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import { email, github, linkedin } from "@/lib/projects";

const profiles = [
  { label: "GitHub", href: github, icon: FaGithub },
  { label: "LinkedIn", href: linkedin, icon: FaLinkedin },
  {
    label: "Medium",
    href: "https://medium.com/@imarpitajaiswal",
    icon: FaMedium,
  },
  { label: "X", href: "https://x.com/imarpitajaiswal", icon: FaXTwitter },
  { label: "Gmail", href: "mailto:" + email, icon: SiGmail },
];

export default function SocialLinks() {
  return (
    <div className="social">
      {profiles.map(({ label, href, icon: Icon }) => (
        <a key={label} href={href} aria-label={label} title={label}>
          <Icon aria-hidden="true" />
          {label !== "X" && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}
