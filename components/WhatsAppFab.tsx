import Link from "next/link";
import { CONTACT } from "@/lib/content";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFab() {
  return (
    <Link
      href={CONTACT.waBase}
      className="float-wa"
      target="_blank"
      rel="noopener"
      aria-label="تواصل على واتساب"
    >
      <WhatsAppIcon />
    </Link>
  );
}