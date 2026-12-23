
"use client";

import { useEffect, useMemo, useState } from "react";
import L from "leaflet";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

function MapController({ vehicle, layoutVersion }) {
  const map = useMap();

  useEffect(() => {
    if (!vehicle?.coordinates || !map.getContainer()) return;

    const [lat, lng] = vehicle.coordinates;

    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

    const timeout = window.setTimeout(() => {
      if (map.getContainer()) {
        map.flyTo([lat, lng], 14, {
          duration: 0.8,
          easeLinearity: 0.25,
        });
      }
    }, 100);

    return () => window.clearTimeout(timeout);
  }, [vehicle, map]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (map.getContainer()) {
        map.invalidateSize({
          pan: false,
          debounceMoveend: true,
        });
      }
    }, 150);

    return () => window.clearTimeout(timeout);
  }, [layoutVersion, map]);

  return null;
}

function createVehicleIcon(selected) {
  return L.divIcon({
    className: "fleet-marker-container",
    html: `
      <div style="
        width: 35px;
        height: 35px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: ${selected ? "#7367f0" : "#ffffff"};
        border: 2px solid ${selected ? "#ffffff" : "#7367f0"};
        box-shadow: 0 3px 12px rgba(40,36,61,0.28);
        color: ${selected ? "#ffffff" : "#4b465c"};
        font-size: 19px;
        transform: ${selected ? "scale(1.13)" : "scale(1)"};
        transition: all 200ms ease;
      ">
        🚘
      </div>
    `,
    iconSize: [35, 35],
    iconAnchor: [17, 17],
    popupAnchor: [0, -18],
  });
}

export default function FleetMap({
  vehicles = [],
  selectedIndex = 0,
  onSelectVehicle,
  layoutVersion,
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const validVehicles = useMemo(() => {
    return vehicles
      .map((vehicle, originalIndex) => ({
        ...vehicle,
        originalIndex,
      }))
      .filter((vehicle) => {
        const coordinates = vehicle.coordinates;

        return (
          Array.isArray(coordinates) &&
          coordinates.length === 2 &&
          Number.isFinite(coordinates[0]) &&
          Number.isFinite(coordinates[1])
        );
      });
  }, [vehicles]);

  const selectedVehicle = vehicles[selectedIndex];

  const icons = useMemo(
    () =>
      validVehicles.map((vehicle) =>
        createVehicleIcon(vehicle.originalIndex === selectedIndex)
      ),
    [validVehicles, selectedIndex]
  );

  if (!mounted) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#e9edf0] text-sm text-[#8a8697]">
        Loading map...
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <MapContainer
        key="apex-fleet-map"
        center={[40.7505, -73.995]}
        zoom={13}
        scrollWheelZoom
        zoomControl
        className="fleet-leaflet-map h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapController
          vehicle={selectedVehicle}
          layoutVersion={layoutVersion}
        />

        {validVehicles.map((vehicle, index) => (
          <Marker
            key={`${vehicle.id}-${vehicle.originalIndex}`}
            position={vehicle.coordinates}
            icon={icons[index]}
            eventHandlers={{
              click: () => {
                onSelectVehicle?.(vehicle.originalIndex);
              },
            }}
          >
            <Popup>
              <div className="min-w-[145px]">
                <p className="font-semibold text-[#4b465c]">
                  {vehicle.id}
                </p>

                <p className="mt-1 text-xs text-[#6f6b7d]">
                  {vehicle.location}
                </p>

                <p className="mt-2 text-xs font-medium text-[#7367f0]">
                  Delivery Process: {vehicle.progress}%
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <style jsx global>{`
        .fleet-leaflet-map {
          z-index: 1;
          background: #e9edf0;
          font-family: inherit;
        }

        .fleet-leaflet-map .leaflet-control-zoom {
          border: 0 !important;
          border-radius: 8px !important;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(40, 36, 61, 0.15);
        }

        .fleet-leaflet-map .leaflet-control-zoom a {
          color: #4b465c;
          border-color: #eeedf0 !important;
        }

        .fleet-leaflet-map .leaflet-control-attribution {
          font-size: 9px;
        }

        .fleet-marker-container {
          background: transparent;
          border: 0;
        }
      `}</style>
    </div>
  );
}
