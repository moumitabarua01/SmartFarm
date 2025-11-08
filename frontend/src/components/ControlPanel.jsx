import './ControlPanel.css'

function ControlPanel({ irrigationStatus, farmInfo, sensorData, onQuickAction }) {
  const isIrrigationOn = irrigationStatus.status === 'ON'
  const isAutoMode = irrigationStatus.status === 'AUTO'

  return (
    <div className="control-panel">
      <h2>🎛️ Control Visual</h2>
      
      <div className="valve-indicator">
        <h3>Irrigation Valve</h3>
        <div className={`valve-led ${isIrrigationOn ? 'on' : 'off'} ${isAutoMode ? 'auto' : ''}`}>
          <div className="led-circle">
            <div className="led-glow"></div>
          </div>
          <div className="valve-status">
            <span className="status-label">
              {isAutoMode ? 'AUTO' : isIrrigationOn ? 'ON' : 'OFF'}
            </span>
            <span className="status-subtitle">
              {isAutoMode ? 'Automatic Mode' : isIrrigationOn ? 'Watering Active' : 'Valve Closed'}
            </span>
          </div>
        </div>
      </div>

      <div className="farm-info-card">
        <h3>🏡 Farm Information</h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Farm Name:</span>
            <span className="info-value">{farmInfo.name}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Crop Type:</span>
            <span className="info-value">{farmInfo.cropType}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Last Updated:</span>
            <span className="info-value">{farmInfo.lastUpdated}</span>
          </div>
        </div>
      </div>

      <div className="sensor-summary">
        <h3>📈 Quick Sensor Summary</h3>
        <div className="summary-item">
          <span className="summary-label">Moisture Level:</span>
          <div className="moisture-bar">
            <div 
              className="moisture-fill" 
              style={{ width: `${sensorData.moisture}%` }}
            ></div>
          </div>
          <span className="summary-value">{sensorData.moisture}%</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Temperature:</span>
          <span className={`summary-value ${sensorData.temperature > 25 ? 'high' : 'normal'}`}>
            {sensorData.temperature}°C
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Humidity:</span>
          <span className="summary-value">{sensorData.humidity}%</span>
        </div>
      </div>

      <div className="action-buttons">
        <button 
          className={`action-btn ${isIrrigationOn ? 'active' : ''}`}
          onClick={() => onQuickAction('irrigation on')}
        >
          💧 Turn ON
        </button>
        <button 
          className={`action-btn ${!isIrrigationOn && !isAutoMode ? 'active' : ''}`}
          onClick={() => onQuickAction('irrigation off')}
        >
          ⛔ Turn OFF
        </button>
        <button 
          className={`action-btn ${isAutoMode ? 'active' : ''}`}
          onClick={() => onQuickAction('irrigation auto')}
        >
          🔄 Auto Mode
        </button>
      </div>
    </div>
  )
}

export default ControlPanel

