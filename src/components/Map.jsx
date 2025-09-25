import { MapContainer, TileLayer, useMapEvents } from 'react-leaflet';
import SignalMarker from './SignalMarker';
import RoadNetworkOverlay from './RoadNetworkOverlay';
import { addSignal } from '../services/firebase';

// Helper component that listens for map click events
const MapClickHandler = () => {
  useMapEvents({
    click: (e) => {
      const { lat, lng } = e.latlng;
      if (window.confirm(`Add a new signal at coordinates: ${lat.toFixed(4)}, ${lng.toFixed(4)}?`)) {
        addSignal(lat, lng);
      }
    },
  });
  return null;
};

const Map = ({ signals, isAdmin = false }) => {
  const odishaCenter = [20.9517, 85.0985];

  return (
    <MapContainer center={odishaCenter} zoom={8} style={{ height: '100%', width: '100%' }}>
      {/* Base map layer from OpenStreetMap */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {/* Road network overlay */}
      <RoadNetworkOverlay />

      {/* Render all signal markers */}
      {signals.map((signal) => (
        <SignalMarker
          key={signal.id}
          position={[signal.lat, signal.lng]}
          status={signal.status}
        />
      ))}
      
      {/* Only enable the click-to-add functionality if in admin mode */}
      {isAdmin && <MapClickHandler />}
    </MapContainer>
  );
};

export default Map;