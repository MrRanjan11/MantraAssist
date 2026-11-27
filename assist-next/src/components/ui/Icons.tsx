import {
  Baby,
  BellRing,
  BrainCircuit,
  Eye,
  FileText,
  Handshake,
  Headphones,
  PhoneCall,
  Quote,
  ReceiptText,
  UserCheck,
  Users,
  Waves,
} from "lucide-react";
import type { SocialKey } from "@/data/navigation";
import type {
  SafetyCardItem,
  SolutionItem,
  SpecialtyItem,
  StatCounterItem,
} from "@/data/home";

export function SolutionIcon({
  iconKey,
}: {
  iconKey: SolutionItem["iconKey"];
}) {
  switch (iconKey) {
    case "headphones":
      return <Headphones size={24} strokeWidth={2} aria-hidden="true" />;
    case "phone-call":
      return <PhoneCall size={24} strokeWidth={2} aria-hidden="true" />;
    case "receipt-text":
      return <ReceiptText size={24} strokeWidth={2} aria-hidden="true" />;
    case "rx-file":
      return (
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth={0}
          viewBox="0 0 32 32"
          height="24"
          width="24"
          aria-hidden="true"
        >
          <path d="M 6 3 L 6 29 L 26 29 L 26 9.5996094 L 25.699219 9.3007812 L 19.699219 3.3007812 L 19.400391 3 L 6 3 z M 8 5 L 18 5 L 18 11 L 24 11 L 24 27 L 8 27 L 8 5 z M 20 6.4003906 L 22.599609 9 L 20 9 L 20 6.4003906 z M 11 11 L 11 20 L 13 20 L 13 17 L 13.599609 17 L 16.099609 21.400391 L 14 25 L 16 25 L 17 23.199219 L 18 25 L 20 25 L 18 21.400391 L 20 18 L 18 18 L 17 19.699219 L 15.300781 16.699219 C 16.300781 16.199219 16.900391 15.2 16.900391 14 C 16.900391 12.4 15.500391 11 13.900391 11 L 11 11 z M 13 13 L 14 13 C 14.6 13 15 13.4 15 14 C 15 14.6 14.6 15 14 15 L 13 15 L 13 13 z" />
        </svg>
      );
    case "bell-ring":
      return <BellRing size={24} strokeWidth={2} aria-hidden="true" />;
    case "nurse-cap":
      return (
        <svg
          stroke="currentColor"
          fill="none"
          strokeWidth={2}
          viewBox="0 0 24 24"
          strokeLinecap="round"
          strokeLinejoin="round"
          height="24"
          width="24"
          aria-hidden="true"
        >
          <path d="M12 5c2.941 0 6.685 1.537 9 3l-2 11h-14l-2 -11c2.394 -1.513 6.168 -3.005 9 -3" />
          <path d="M10 12h4" />
          <path d="M12 10v4" />
        </svg>
      );
  }
}

export function SpecialtyIcon({
  iconKey,
}: {
  iconKey: SpecialtyItem["iconKey"];
}) {
  switch (iconKey) {
    case "baby":
      return <Baby size={24} strokeWidth={2} aria-hidden="true" />;
    case "eye":
      return <Eye size={24} strokeWidth={2} aria-hidden="true" />;
    case "bone":
      return (
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth={0}
          viewBox="0 0 512 512"
          height="24"
          width="24"
          aria-hidden="true"
        >
          <path d="M22.91 15.15v55.19C52.94 91.19 99.09 120.3 139.7 148.4c21.1 14.6 40.7 28.9 55.7 41.8 15.1 12.8 26.1 23 29.5 35.7l.3 1v1c.4 15.2 3.7 25.2 7.9 31.2s9.1 8.6 15.6 9.5c12.9 1.9 32.2-6 47.3-19.2 15-13.2 25-30.9 24.2-44.2-.4-6.6-2.9-12.4-9.4-18.1-6.4-5.7-17.3-11.1-33.9-14.6-12-2.5-27.8-11.4-49.3-24.3-21.5-12.8-47.5-29.5-74.5-47.2-47.4-31.24-96.84-64.79-130.19-85.85zM191.9 18c17.6 11.41 48.1 31.99 79.9 57.23C320.7 114 371.4 164.4 380.7 202.2v.1c2.4 10 3.5 36.8 2.8 69.2-.7 32.3-2.7 70.9-5.2 108-3 45.2-6.6 87.9-8.9 114.5h18.1c2.3-26.8 5.8-68.8 8.8-113.3 2.4-37.2 4.5-76 5.2-108.9.7-32.8.4-58.8-3.4-73.8v-.1C386.3 150 332.9 100.7 283 61.12 261.8 44.31 241.1 29.51 224.3 18zM18 142.7v24.5c48.95 44.6 118.5 101.7 163.9 134.3-10.6 58.8-8.6 132.7-7 192.5h18c-1.7-61.9-3.5-138.3 7.6-194.7l1.2-5.8-4.8-3.4C149.1 256.4 67.59 189 18 142.7zm317.3 33l8 79.6c8.5-4.9 13.8-10.8 17-17 4.3-8.6 4.8-18.4 2.4-28.2-3.9-15-15.2-28.6-27.4-34.4zm-18.5 87.5c-2.6 1.7-6.8 5.8-13.2 10.2-11.8 8.2-31.4 15.8-66.1 13.8-.8 8.1 2.6 15.2 10.2 22.5 9.4 9.2 25.4 17.2 44.2 21.4l3 .7 2 2.4c4.5 5.6 5.7 11.6 7.5 20.1 1.8 8.5 3.4 19.1 4.8 31.1 2.8 24.1 4.9 54 6.4 83.2.4 8.6.8 17.1 1.1 25.4h29c-1.2-53.3-.6-113.2 5.2-176.4.1-12.3-.5-24.3-4.4-33.7-3.9-9.4-10.4-16.4-25-21.5-1.9-.7-3.5 0-4.7.8zm-76.6 63.9c0 3.2.1 6.4.3 9.6.7 13.6 3.3 25.7 7.2 30.8l1.9 2.5-.4 124H267l2.1-127.3 2.3-2.5c5.7-6.2 8.2-11.5 10-17.3-15.9-4.3-30.2-10.9-41.2-19.8z" />
        </svg>
      );
    case "venus":
      return (
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth={0}
          viewBox="0 0 24 24"
          height="24"
          width="24"
          aria-hidden="true"
        >
          <path d="M11 15.9339C7.33064 15.445 4.5 12.3031 4.5 8.5C4.5 4.35786 7.85786 1 12 1C16.1421 1 19.5 4.35786 19.5 8.5C19.5 12.3031 16.6694 15.445 13 15.9339V18H18V20H13V24H11V20H6V18H11V15.9339ZM12 14C15.0376 14 17.5 11.5376 17.5 8.5C17.5 5.46243 15.0376 3 12 3C8.96243 3 6.5 5.46243 6.5 8.5C6.5 11.5376 8.96243 14 12 14Z" />
        </svg>
      );
    case "tooth":
      return (
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth={0}
          viewBox="0 0 256 256"
          height="24"
          width="24"
          aria-hidden="true"
        >
          <path d="M171,71.42,149.54,80,171,88.57A8,8,0,1,1,165,103.42L128,88.61,91,103.42A8,8,0,1,1,85,88.57L106.46,80,85,71.42A8,8,0,1,1,91,56.57l37,14.81,37-14.81A8,8,0,1,1,171,71.42Zm53,8.33c0,42.72-8,75.4-14.69,95.28-8.73,25.8-20.63,45.49-32.65,54a15.69,15.69,0,0,1-15.95,1.41,16.09,16.09,0,0,1-9.18-13.36C150.68,205.58,146.48,168,128,168s-22.68,37.59-23.53,49.11a16.09,16.09,0,0,1-16,14.9,15.67,15.67,0,0,1-9.13-2.95c-12-8.53-23.92-28.22-32.65-54C40,155.15,32,122.47,32,79.75A56,56,0,0,1,88,24h80A56,56,0,0,1,224,79.75Zm-16,0A40,40,0,0,0,168,40H88A40,40,0,0,0,48,79.76c0,40.55,7.51,71.4,13.85,90.14,11.05,32.66,23,43.37,26.61,46C91.57,174.67,105.59,152,128,152s36.45,22.71,39.49,63.94h0c3.6-2.59,15.57-13.26,26.66-46C200.49,151.16,208,120.31,208,79.76Z" />
        </svg>
      );
    case "waves":
      return <Waves size={24} strokeWidth={2} aria-hidden="true" />;
  }
}

export function SafetyIcon({
  iconKey,
}: {
  iconKey: SafetyCardItem["iconKey"];
}) {
  switch (iconKey) {
    case "user-check":
      return <UserCheck size={24} strokeWidth={2} aria-hidden="true" />;
    case "brain-circuit":
      return <BrainCircuit size={24} strokeWidth={2} aria-hidden="true" />;
    case "handshake":
      return <Handshake size={24} strokeWidth={2} aria-hidden="true" />;
  }
}

export function StatIcon({
  iconKey,
}: {
  iconKey: StatCounterItem["iconKey"];
}) {
  switch (iconKey) {
    case "phone-call":
      return <PhoneCall size={24} strokeWidth={2} aria-hidden="true" />;
    case "file-text":
      return <FileText size={24} strokeWidth={2} aria-hidden="true" />;
    case "receipt-text":
      return <ReceiptText size={24} strokeWidth={2} aria-hidden="true" />;
    case "users":
      return <Users size={24} strokeWidth={2} aria-hidden="true" />;
  }
}

export function QuoteIcon() {
  return <Quote size={32} strokeWidth={2} aria-hidden="true" />;
}

export function SocialIcon({ iconKey }: { iconKey: SocialKey }) {
  switch (iconKey) {
    case "facebook":
      return (
        <svg viewBox="0 0 512 512" aria-hidden="true">
          <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 448 512" aria-hidden="true">
          <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
        </svg>
      );
    case "x-twitter":
      return (
        <svg viewBox="0 0 512 512" aria-hidden="true">
          <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 576 512" aria-hidden="true">
          <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 448 512" aria-hidden="true">
          <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
        </svg>
      );
  }
}
