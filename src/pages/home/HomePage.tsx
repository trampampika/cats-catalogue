import { useState } from "react";
import { CatCatalog } from "../../features/cat-catalog/CatCatalog";
import { ShelterForm } from "../../features/shelter-form/shelter-form";

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div>
      <CatCatalog searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <div className="cells-grid-wrapper">
        <ShelterForm />
      </div>
    </div>
  );
}