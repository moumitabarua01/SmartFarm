import { useRef, useEffect } from 'react'
import './StatusPanel.css'

function StatusPanel({ sensorData, irrigationStatus, logs }) {
  const logContainerRef = useRef(null)

  useEffect(() => {
    // Auto-scroll to bottom when new logs arrive
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight
    }
  }, [logs])

  const getLogClassName = (type) => {
    switch (type) {
      case 'success':
        return 'log-success'
      case 'error':
        return 'log-error'
      case 'command':
        return 'log-command'
      default:
        return 'log-info'
    }
  }

  return (
    <div className="status-panel">
      <h2>📊 Status & Output</h2>
      
      <div className="sensor-readings">
        <h3>Current Sensor Readings</h3>
        <div className="sensor-grid">
          <div className="sensor-item">
            <span className="sensor-icon">💧</span>
            <div className="sensor-info">
              <span className="sensor-label">Soil Moisture</span>
              <span className="sensor-value">{sensorData.moisture}%</span>
            </div>
          </div>
          <div className="sensor-item">
            <span className="sensor-icon">🌡️</span>
            <div className="sensor-info">
              <span className="sensor-label">Temperature</span>
              <span className="sensor-value">{sensorData.temperature}°C</span>
            </div>
          </div>
          <div className="sensor-item">
            <span className="sensor-icon">💨</span>
            <div className="sensor-info">
              <span className="sensor-label">Humidity</span>
              <span className="sensor-value">{sensorData.humidity}%</span>
            </div>
          </div>
        </div>
        <p className="sensor-timestamp">Last updated: {sensorData.timestamp}</p>
      </div>

      <div className="irrigation-status-display">
        <h3>Irrigation Status</h3>
        <div className={`irrigation-badge ${irrigationStatus.status.toLowerCase()}`}>
          <span className="status-icon">
            {irrigationStatus.status === 'ON' ? '✅' : 
             irrigationStatus.status === 'AUTO' ? '🔄' : '❌'}
          </span>
          <span className="status-text">
            {irrigationStatus.status} ({irrigationStatus.mode})
          </span>
        </div>
      </div>

      <div className="log-console">
        <h3>Command History & Logs</h3>
        <div className="log-container" ref={logContainerRef}>
          {logs.length === 0 ? (
            <p className="no-logs">No logs yet. Enter a command to get started.</p>
          ) : (
            logs.map((log, index) => (
              <div key={index} className={`log-entry ${getLogClassName(log.type)}`}>
                <span className="log-time">[{log.timestamp}]</span>
                <span className="log-message">{log.message}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default StatusPanel

