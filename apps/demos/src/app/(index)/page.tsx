import { redirect } from "next/navigation";
import { hostUrl } from "@orom/ui";

/** The demos host has no home page of its own: send visitors to the portfolio's screening room. */
export default function Index() {
  redirect(`${hostUrl("site")}/ar#portfolio`);
}
