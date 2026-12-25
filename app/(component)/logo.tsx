import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Roam Iran home" className={className}>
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
