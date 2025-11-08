import { useState, useEffect } from 'react'
import './App.css'
import CommandPanel from './components/CommandPanel'
import StatusPanel from './components/StatusPanel'
import ControlPanel from './components/ControlPanel'
import api from './services/api'

function App() {
  const [command, setCommand] = useState('')
  const [commandHistory, setCommandHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [sensorData, setSensorData] = useState({
    moisture: 0,
    temperature: 0,
    humidity: 0,
    timestamp: new Date().toLocaleString()
  })
  const [irrigationStatus, setIrrigationStatus] = useState({
    status: 'OFF', // ON, OFF, AUTO
    mode: 'MANUAL'
  })
  const [logs, setLogs] = useState([])
  const [farmInfo, setFarmInfo] = useState({
    name: 'Green Valley Farm',
    cropType: 'Tomatoes',
    lastUpdated: new Date().toLocaleString()
  })
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)

  const availableCommands = [
    'show sensors',
    'show irrigation',
    'irrigation on',
    'irrigation off',
    'irrigation auto',
    'show status',
    'show history'
  ]

  // Fetch initial sensor data
  useEffect(() => {
    fetchSensorData()
    const interval = setInterval(fetchSensorData, 5000) // Update every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchSensorData = async () => {
    try {
      // TODO: Replace with actual API call
      // const response = await api.get('/sensors/')
      // setSensorData(response.data)
      
      // Mock data for now
      setSensorData({
        moisture: Math.floor(Math.random() * 100),
        temperature: (Math.random() * 30 + 15).toFixed(1),
        humidity: Math.floor(Math.random() * 100),
        timestamp: new Date().toLocaleString()
      })
      setFarmInfo(prev => ({
        ...prev,
        lastUpdated: new Date().toLocaleString()
      }))
    } catch (error) {
      addLog('Error fetching sensor data', 'error')
    }
  }

  const handleCommandChange = (e) => {
    const value = e.target.value
    setCommand(value)
    
    if (value.length > 0) {
      const filtered = availableCommands.filter(cmd => 
        cmd.toLowerCase().startsWith(value.toLowerCase())
      )
      setSuggestions(filtered)
      setShowSuggestions(filtered.length > 0)
    } else {
      setShowSuggestions(false)
    }
  }

  const handleCommandSubmit = async () => {
    if (!command.trim()) return

    const cmd = command.toLowerCase().trim()
    addLog(`> ${command}`, 'command')
    setCommandHistory(prev => [...prev, command])
    setHistoryIndex(-1)
    setCommand('')
    setShowSuggestions(false)

    // Parse and execute command
    await executeCommand(cmd)
  }

  const executeCommand = async (cmd) => {
    try {
      if (cmd === 'show sensors' || cmd === 'sensors') {
        addLog(`Moisture: ${sensorData.moisture}%`, 'info')
        addLog(`Temperature: ${sensorData.temperature}°C`, 'info')
        addLog(`Humidity: ${sensorData.humidity}%`, 'info')
      } else if (cmd === 'show irrigation' || cmd === 'irrigation') {
        addLog(`Irrigation Status: ${irrigationStatus.status}`, 
          irrigationStatus.status === 'ON' ? 'success' : 'info')
        addLog(`Mode: ${irrigationStatus.mode}`, 'info')
      } else if (cmd === 'irrigation on' || cmd === 'irrigate on') {
        setIrrigationStatus({ status: 'ON', mode: 'MANUAL' })
        addLog('Irrigation turned ON', 'success')
        // TODO: API call to turn on irrigation
        // await api.post('/irrigation/on/')
      } else if (cmd === 'irrigation off' || cmd === 'irrigate off') {
        setIrrigationStatus({ status: 'OFF', mode: 'MANUAL' })
        addLog('Irrigation turned OFF', 'error')
        // TODO: API call to turn off irrigation
        // await api.post('/irrigation/off/')
      } else if (cmd === 'irrigation auto' || cmd === 'irrigate auto') {
        setIrrigationStatus({ status: 'AUTO', mode: 'AUTO' })
        addLog('Irrigation set to AUTO mode', 'info')
        // TODO: API call to set auto mode
        // await api.post('/irrigation/auto/')
      } else if (cmd === 'show status' || cmd === 'status') {
        addLog('=== System Status ===', 'info')
        addLog(`Farm: ${farmInfo.name}`, 'info')
        addLog(`Crop: ${farmInfo.cropType}`, 'info')
        addLog(`Irrigation: ${irrigationStatus.status}`, 
          irrigationStatus.status === 'ON' ? 'success' : 'info')
      } else if (cmd === 'show history' || cmd === 'history') {
        addLog('=== Recent History ===', 'info')
        const recentLogs = logs.slice(-5).reverse()
        recentLogs.forEach(log => {
          addLog(log.message, log.type, false)
        })
      } else {
        addLog(`Unknown command: "${cmd}"`, 'error')
        addLog('Available commands: show sensors, show irrigation, irrigation on/off/auto', 'info')
      }
    } catch (error) {
      addLog(`Error executing command: ${error.message}`, 'error')
    }
  }

  const addLog = (message, type = 'info', addToLogs = true) => {
    const logEntry = {
      message,
      type,
      timestamp: new Date().toLocaleTimeString()
    }
    if (addToLogs) {
      setLogs(prev => [...prev, logEntry].slice(-50)) // Keep last 50 logs
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleCommandSubmit()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 
          ? commandHistory.length - 1 
          : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setCommand(commandHistory[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex >= 0) {
        const newIndex = historyIndex + 1
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1)
          setCommand('')
        } else {
          setHistoryIndex(newIndex)
          setCommand(commandHistory[newIndex])
        }
      }
    } else if (e.key === 'Tab' && suggestions.length > 0) {
      e.preventDefault()
      setCommand(suggestions[0])
      setShowSuggestions(false)
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setCommand(suggestion)
    setShowSuggestions(false)
  }

  const handleQuickAction = (action) => {
    setCommand(action)
    setTimeout(() => handleCommandSubmit(), 100)
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>🌾 SmartFarm Control Center</h1>
        <p className="subtitle">Farm Management Dashboard</p>
      </header>

      <div className="dashboard-container">
        <div className="dashboard-left">
          <CommandPanel
            command={command}
            onCommandChange={handleCommandChange}
            onCommandSubmit={handleCommandSubmit}
            onKeyDown={handleKeyDown}
            suggestions={suggestions}
            showSuggestions={showSuggestions}
            onSuggestionClick={handleSuggestionClick}
            onQuickAction={handleQuickAction}
          />

          <StatusPanel
            sensorData={sensorData}
            irrigationStatus={irrigationStatus}
            logs={logs}
          />
        </div>

        <div className="dashboard-right">
          <ControlPanel
            irrigationStatus={irrigationStatus}
            farmInfo={farmInfo}
            sensorData={sensorData}
            onQuickAction={handleQuickAction}
          />
        </div>
      </div>
    </div>
  )
}

export default App
