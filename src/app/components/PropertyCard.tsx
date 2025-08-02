/* eslint-disable @next/next/no-img-element */
import { Property } from "../types";

interface Props {
  property: Property;
  onMapView: (property: Property) => void;
}

export default function PropertyCard({ property, onMapView }: Props) {
  return (
    <div className="bg-white border rounded-md shadow hover:shadow-lg transition p-4 flex flex-col">
      <img src={property.images?.[0]} alt={property.title} className="w-full h-48 object-cover rounded-md mb-4" />
      <h3 className="text-lg font-bold">{property.title}</h3>
      <p className="text-sm text-gray-500">{property.location.city}, {property.location.state}</p>
      <p className="text-blue-600 font-semibold">₹{property.price.toLocaleString()}</p>
      <p className="text-sm">{property.bedrooms} BHK</p>
      <button
        className="mt-2 text-sm text-blue-600 hover:underline"
        onClick={() => onMapView(property)}
      >
        View on Map
      </button>
    </div>
  );
}
