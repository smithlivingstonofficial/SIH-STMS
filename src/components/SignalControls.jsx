import { updateSignalStatus, deleteSignal } from '../services/firebase';
import './SignalControls.css';

const SignalControls = ({ signals }) => {
  if (!signals || signals.length === 0) {
    return <p>No signals found. Click on the admin map to add one.</p>;
  }

  return (
    <div className="signal-list">
      {signals.map((signal) => (
        <div key={signal.id} className="signal-item">
          <p className="signal-id">ID: {signal.id.substring(0, 6)}...</p>
          <p>Current Status: <span className={`status-${signal.status}`}>{signal.status}</span></p>
          <div className="button-group">
            <button className="btn-green" onClick={() => updateSignalStatus(signal.id, 'green')}>Set Green</button>
            <button className="btn-yellow" onClick={() => updateSignalStatus(signal.id, 'yellow')}>Set Yellow</button>
            <button className="btn-red" onClick={() => updateSignalStatus(signal.id, 'red')}>Set Red</button>
          </div>
          <button className="btn-delete" onClick={() => {
            if (window.confirm("Are you sure you want to delete this signal?")) {
              deleteSignal(signal.id);
            }
          }}>
            Delete Signal
          </button>
        </div>
      ))}
    </div>
  );
};

export default SignalControls;