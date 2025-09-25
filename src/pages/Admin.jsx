import { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';
import Map from '../components/Map';
import SignalControls from '../components/SignalControls';
import './Admin.css';

const Admin = () => {
  const [signals, setSignals] = useState([]);

  useEffect(() => {
    // Subscribe to real-time updates to show in the control panel
    const unsubscribe = onSnapshot(collection(db, 'signals'), (snapshot) => {
      const signalsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setSignals(signalsData);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="admin-container">
      <div className="map-wrapper">
        <h2>Admin Map: Click to Add a New Signal</h2>
        <Map signals={signals} isAdmin={true} />
      </div>
      <div className="controls-wrapper">
        <h2>Signal Controls</h2>
        <SignalControls signals={signals} />
      </div>
    </div>
  );
};

export default Admin;