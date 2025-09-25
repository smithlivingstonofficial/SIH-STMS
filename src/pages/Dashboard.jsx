import { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';
import Map from '../components/Map';

const Dashboard = () => {
  const [signals, setSignals] = useState([]);
  
  useEffect(() => {
    // Subscribe to real-time updates from the 'signals' collection
    const unsubscribe = onSnapshot(collection(db, 'signals'), (snapshot) => {
      const signalsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setSignals(signalsData);
    });

    // Unsubscribe from updates when the component unmounts
    return () => unsubscribe();
  }, []);

  return (
    <div style={{ padding: '0 20px' }}>
      <h1>Real-Time Traffic Signal Map</h1>
      <div style={{ height: '75vh', width: '100%', border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
         <Map signals={signals} />
      </div>
    </div>
  );
};

export default Dashboard;