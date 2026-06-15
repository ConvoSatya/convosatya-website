import { redirect } from "next/navigation";

// The old /product page is retired. FAUST now lives at /product/faust.
// Redirect to preserve any existing inbound links.
export default function ProductPage() {
  redirect("/product/faust");
}
