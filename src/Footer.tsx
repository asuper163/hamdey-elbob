import SocialMedia from "./SocialMedia";

export default function Footer() {
  return (
    <footer className="w-full bg-[#171717] py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-5">
        <h2 className="text-[#D4AF62] text-lg sm:text-2xl font-semibold">
          Follow Hamdy Barber Shop
        </h2>

        <SocialMedia />

        <p className="text-gray-400 text-xs sm:text-sm text-center">
          © 2026 Hamdy Barber Shop. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
