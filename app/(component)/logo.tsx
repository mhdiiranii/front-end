import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  onClick?: () => void;
};

export default function Logo({ className = "", onClick }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Roam Iran home"
      className={className}
      onClick={onClick}
    >
      <Image
        src="/logo.png"
        width={50}
        height={50}
        alt=""
        aria-hidden="true"
      />
      <span className="head-2">Roam Iran</span>
    </Link>
  );
}
