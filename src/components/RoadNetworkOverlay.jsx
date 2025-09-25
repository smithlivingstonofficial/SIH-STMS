import { useEffect, useState } from 'react';
import { GeoJSON } from 'react-leaflet';

const RoadNetworkOverlay = () => {
  const [roadData, setRoadData] = useState(null);

  const roadStyle = {
    color: '#0033cc',
    weight: 2,
    opacity: 0.7,
  };

  useEffect(() => {
    // Fetch the GeoJSON file containing Odisha road data
    fetch('https://gist.githubusercontent.com/Avdhesh-Varshney/9284d2f0933fee38b81203a95d4dd48f/raw/e3c98f98d578631ef550f582315b7405f6392503/odisha_roads.json')
      .then((response) => response.json())
      .then((data) => setRoadData(data))
      .catch((error) => console.error("Error fetching road data:", error));
  }, []);

  // Render the GeoJSON layer only once the data has been loaded
  return roadData ? <GeoJSON data={roadData} style={roadStyle} /> : null;
};

export default RoadNetworkOverlay;