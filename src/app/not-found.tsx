import Link from "next/link";
import { Message } from "@/components/feedback/Message";

export default function NotFound() {
  return (
    <Message title="Page not found">
      <Link href="/" className="text-accent">
        Go to the home page
      </Link>
    </Message>
  );
}
