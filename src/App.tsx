import BgImg from "/src/assets/Bg.jpg";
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

export default function App() {
  return (
    <main
      className="h-dvh  w-full  flex flex-col relative bg-[url(/src/assets/Bg.png) bg-contain bg-center bg-no-repeat]"
      style={{
        backgroundImage: `url(${BgImg})`,
      }}
    >
      {/* Hero Section */}
      <section
        className="
          relative
          flex-1
          w-full
          flex items-center justify-center
          bg-cover bg-center bg-no-repeat 
        "
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 " />
      </section>

      {/* Footer */}
      <footer className="w-full  py-8 sm:py-1 px-4">
        <div
          className="
          max-w-7xl
          mx-auto
          flex flex-col
          items-center
          gap-5
        "
        >
          <h2
            className="
            text-[#D4AF62]
            font-semibold
            text-lg
            sm:text-xl
            md:text-2xl
          "
          >
            Follow Us
          </h2>

          {/* Social Media */}
          <div className="flex items-center justify-center gap-5 sm:gap-7">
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
                    w-11 h-11
                    sm:w-12 sm:h-12
                    rounded-full
                    border border-[#D4AF62]
                    text-[#D4AF62]
                    text-xl sm:text-2xl
                    hover:bg-[#D4AF62]
                    hover:text-black
                    hover:scale-110
                    transition-all duration-300
                  "
                >
                  <Icon />
                </a>
              );
            })}
          </div>

          <div className="w-full max-w-xs border-t border-[#D4AF62]/30 my-2" />

          <p
            className="
            text-gray-300
            text-xs
            sm:text-sm
            text-center
          "
          >
            © {new Date().getFullYear()} Created By TAPLY All
          </p>
        </div>
      </footer>
    </main>
  );
}
