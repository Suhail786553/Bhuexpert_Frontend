import { useState } from "react";
import PropertyCard from "./PropertyCard";
import Map from "./Map";
import { Property } from "../types";

export default function PropertyGrid({ properties }: { properties: Property[] }) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [amenities, setAmenities] = useState<{ lat: number; lng: number; type: string }[]>([]);

  const handleMapView = async (property: Property) => {
    setSelectedProperty(property);
    const res = await fetch(`http://localhost:5000/api/properties/${property._id}/nearby-amenities`);
    const data = await res.json();

    const extracted = Object.values(data.amenities)
      .flat()
      .map((a: any) => ({
        lat: a.geometry.location.lat,
        lng: a.geometry.location.lng,
        type: a.types?.[0] || "place",
      }));

    setAmenities(extracted);
  };

  return (
    <>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property._id} property={property} onMapView={handleMapView} />
        ))}
      </div>

      {selectedProperty && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-4 rounded shadow-lg w-full max-w-4xl relative">
            <button onClick={() => setSelectedProperty(null)} className="absolute right-4 top-2 text-gray-600 text-xl">✕</button>
            <h2 className="text-lg font-semibold mb-2">{selectedProperty.title} - Nearby Amenities</h2>
            <Map center={selectedProperty.coordinates} amenities={amenities} />
          </div>
        </div>
      )}
    </>
  );
}
