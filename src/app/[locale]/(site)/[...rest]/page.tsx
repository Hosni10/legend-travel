import { notFound } from "next/navigation";

/** Routes unknown paths (e.g. `/en/does-not-exist`) to the localized not-found UI. */
export default function CatchAllPage() {
  notFound();
}