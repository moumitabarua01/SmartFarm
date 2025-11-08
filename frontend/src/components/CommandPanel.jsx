import './CommandPanel.css'

function CommandPanel({
  command,
  onCommandChange,
  onCommandSubmit,
  onKeyDown,
  suggestions,
  showSuggestions,
  onSuggestionClick,
  onQuickAction
}) {
  return (
    <div className="command-panel">
      <h2>📝 Command Input</h2>
      
      <div className="command-input-wrapper">
        <label htmlFor="command-input">Enter Command:</label>
        <div className="input-container">
          <input
            id="command-input"
            type="text"
            value={command}
            onChange={onCommandChange}
            onKeyDown={onKeyDown}
            placeholder="Type a command (e.g., show sensors, irrigation on)"
            className="command-input"
            autoComplete="off"
          />
          {showSuggestions && suggestions.length > 0 && (
            <div className="suggestions-dropdown">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="suggestion-item"
                  onClick={() => onSuggestionClick(suggestion)}
                >
                  {suggestion}
                </div>
              ))}
            </div>
          )}
        </div>
        <button 
          onClick={onCommandSubmit}
          className="submit-button"
          disabled={!command.trim()}
        >
          Submit
        </button>
      </div>

      <div className="quick-actions">
        <h3>Quick Actions:</h3>
        <div className="quick-buttons">
          <button 
            className="quick-btn irrigation-on"
            onClick={() => onQuickAction('irrigation on')}
          >
            💧 Irrigation ON
          </button>
          <button 
            className="quick-btn irrigation-off"
            onClick={() => onQuickAction('irrigation off')}
          >
            ⛔ Irrigation OFF
          </button>
          <button 
            className="quick-btn irrigation-auto"
            onClick={() => onQuickAction('irrigation auto')}
          >
            🔄 Auto Mode
          </button>
          <button 
            className="quick-btn show-sensors"
            onClick={() => onQuickAction('show sensors')}
          >
            📊 Show Sensors
          </button>
        </div>
      </div>

      <div className="command-hints">
        <p><strong>Available Commands:</strong></p>
        <ul>
          <li><code>show sensors</code> - Display sensor readings</li>
          <li><code>show irrigation</code> - Show irrigation status</li>
          <li><code>irrigation on</code> - Turn irrigation ON</li>
          <li><code>irrigation off</code> - Turn irrigation OFF</li>
          <li><code>irrigation auto</code> - Set to AUTO mode</li>
          <li><code>show status</code> - Show system status</li>
          <li><code>show history</code> - Show recent history</li>
        </ul>
        <p className="hint-text">
          💡 Tip: Use ↑/↓ arrows to navigate command history, Tab to autocomplete
        </p>
      </div>
    </div>
  )
}

export default CommandPanel

