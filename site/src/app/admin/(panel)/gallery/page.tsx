import { redirect } from "next/navigation";

export default function RemovedAdminGalleryPage() {
  redirect("/admin/media");
}
