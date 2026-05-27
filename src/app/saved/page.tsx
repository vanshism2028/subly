import { Header } from "@/components/Header";
import { SavedListings } from "@/components/SavedListings";

export default function SavedPage() {
  return (
    <div className="min-h-full bg-brand-50">
      <Header />
      <SavedListings />
    </div>
  );
}
