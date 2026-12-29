import { Message } from "@/components/feedback/Message";
import { SITE } from "@/lib/constants/site";

export default function Home() {
  return (
    <Message title={SITE.name}>
      <p>{SITE.title}</p>
    </Message>
  );
}
