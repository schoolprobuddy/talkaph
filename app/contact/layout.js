import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Contact talkaPH",
  description: "Email hello@talkaph.com about a phrase, a clip, or the Meet the Filipino Family pack.",
  path: "/contact",
});

export default function ContactLayout({ children }) {
  return children;
}
