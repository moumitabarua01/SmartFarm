# SmartFarm ESP32 Code

ESP32 firmware for SmartFarm IoT sensors and actuators.

## Features

- WiFi connectivity
- Sensor data collection (temperature, humidity, soil moisture, etc.)
- MQTT communication
- HTTP API integration
- Real-time data transmission
- OTA (Over-The-Air) updates support

## Prerequisites

- PlatformIO IDE or PlatformIO CLI
- ESP32 development board
- Required sensors and actuators

## Installation

### Using PlatformIO CLI

1. **Install PlatformIO**
   ```bash
   pip install platformio
   ```

2. **Navigate to the esp32_code directory**
   ```bash
   cd esp32_code
   ```

3. **Install dependencies**
   ```bash
   pio lib install
   ```

4. **Configure WiFi and MQTT settings**
   - Copy `src/config.h.example` to `src/config.h`
   - Edit `src/config.h` with your WiFi credentials and MQTT broker details

5. **Build the project**
   ```bash
   pio run
   ```

6. **Upload to ESP32**
   ```bash
   pio run --target upload
   ```

7. **Monitor serial output**
   ```bash
   pio device monitor
   ```

### Using PlatformIO IDE

1. Open PlatformIO IDE
2. Open the `esp32_code` folder
3. Build and upload using the PlatformIO toolbar

## Project Structure

```
esp32_code/
├── src/
│   ├── main.cpp          # Main firmware code
│   ├── config.h          # Configuration file (create from config.h.example)
│   ├── wifi_manager.h    # WiFi connection management
│   ├── mqtt_client.h     # MQTT client implementation
│   ├── sensors.h         # Sensor reading functions
│   └── actuators.h       # Actuator control functions
├── lib/                  # Custom libraries
├── test/                 # Unit tests
├── platformio.ini        # PlatformIO configuration
├── .gitignore           # Git ignore file
└── README.md             # This file
```

## Configuration

### WiFi Configuration

Edit `src/config.h`:

```cpp
#define WIFI_SSID "your-wifi-ssid"
#define WIFI_PASSWORD "your-wifi-password"
```

### MQTT Configuration

```cpp
#define MQTT_BROKER "your-mqtt-broker-ip"
#define MQTT_PORT 1883
#define MQTT_USER "your-mqtt-username"
#define MQTT_PASSWORD "your-mqtt-password"
#define MQTT_CLIENT_ID "smartfarm-esp32-001"
```

### API Configuration

```cpp
#define API_URL "http://your-backend-url:8000/api"
#define API_KEY "your-api-key"
```

## Sensors Supported

- DHT11/DHT22 (Temperature & Humidity)
- Soil Moisture Sensor
- Light Sensor (LDR)
- pH Sensor
- Water Level Sensor

## Actuators Supported

- Relay modules
- Servo motors
- DC motors
- Solenoid valves
- LED indicators

## MQTT Topics

- `smartfarm/sensor/data` - Sensor data publishing
- `smartfarm/actuator/control` - Actuator control commands
- `smartfarm/device/status` - Device status updates
- `smartfarm/ota/update` - OTA update commands

## Development

### Building

```bash
pio run
```

### Uploading

```bash
pio run --target upload
```

### Monitoring

```bash
pio device monitor
```

### Cleaning

```bash
pio run --target clean
```

## Troubleshooting

### WiFi Connection Issues

- Check SSID and password in `config.h`
- Ensure ESP32 is within WiFi range
- Check serial monitor for connection errors

### MQTT Connection Issues

- Verify MQTT broker is accessible
- Check MQTT credentials
- Ensure firewall allows MQTT port (1883)

### Upload Issues

- Press and hold BOOT button during upload
- Check USB cable connection
- Verify correct COM port in `platformio.ini`

## OTA Updates

To enable OTA updates:

1. Configure OTA settings in `config.h`
2. Build and upload initial firmware via USB
3. Subsequent updates can be done wirelessly via MQTT or HTTP

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly on hardware
4. Submit a pull request

## License

[Specify your license here]

## Support

For issues and questions, please open an issue in the repository.

