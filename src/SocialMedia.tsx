import {FaTiktok, FaInstagram, FaFacebook} from "react-icons/fa";

const socialLinks = [
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@hamdy_elbob1",
    icon: FaTiktok,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/hamdy__elbob?gwpx=MW1zazJ3bHlmZTEycQ%3D%3D&utm_source=qr",
    icon: FaInstagram,
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1FmNz6riPV/?mibextid=wwXIfr",
    icon: FaFacebook,
  },
];

export default function SocialMedia() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
      {socialLinks.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit our ${social.name}`}
            title={social.name}
            className="
              flex items-center justify-center
              w-10 h-10
              sm:w-12 sm:h-12
              rounded-full
              border border-[#D4AF62]
              text-[#D4AF62]
              text-xl sm:text-2xl
              hover:bg-[#D4AF62]
              hover:text-black
              transition-all duration-300
            "
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
