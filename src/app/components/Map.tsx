// ✅ STEP 1: FRONTEND - Create Map.tsx

"use client";
import { GoogleMap, Marker, Circle, LoadScript } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "400px",
};

interface Props {
  center: { lat: number; lng: number };
  amenities: { lat: number; lng: number; type: string }[];
}

export default function Map({ center, amenities }: Props) {
  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={14}>
        <Marker position={center} label="🏠" />
        <Circle center={center} radius={2000} options={{ fillColor: "#3b82f6", fillOpacity: 0.1 }} />
        {amenities.map((a, i) => (
          <Marker key={i} position={a} label={a.type[0].toUpperCase()} />
        ))}
      </GoogleMap>
    </LoadScript>
  );
}
