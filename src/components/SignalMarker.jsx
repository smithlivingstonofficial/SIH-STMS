import { Marker } from 'react-leaflet';
import L from 'leaflet';

// This component creates the custom, colored, circular markers
const SignalMarker = ({ position, status }) => {
  const getIconClassName = () => {
    switch (status) {
      case 'green':
        return 'signal-icon-green';
      case 'yellow':
        return 'signal-icon-yellow';
      case 'red':
        return 'signal-icon-red';
      default:
        return 'signal-icon-grey';
    }
  };

  // Create a custom Leaflet icon using a div, so we can style it with CSS
  const customIcon = new L.divIcon({
    className: `signal-icon ${getIconClassName()}`,
    iconSize: [20, 20],
  });

  return <Marker position={position} icon={customIcon} />;
};

export default SignalMarker;