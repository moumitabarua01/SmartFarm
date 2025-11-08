#include <Arduino.h>
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// Configuration - Create config.h from config.h.example
// #include "config.h"

// WiFi credentials (temporary - move to config.h)
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// API configuration
const char* apiUrl = "http://your-backend-url:8000/api/sensor-data/";

// Pin definitions
const int SENSOR_PIN = 34;  // Analog pin for sensor reading

void setup() {
  Serial.begin(115200);
  delay(1000);

  Serial.println("SmartFarm ESP32 Starting...");

  // Initialize WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println();
  Serial.print("WiFi connected! IP address: ");
  Serial.println(WiFi.localIP());

  // Initialize sensor pins
  pinMode(SENSOR_PIN, INPUT);

  Serial.println("ESP32 initialized successfully!");
}

void loop() {
  // Read sensor data
  int sensorValue = analogRead(SENSOR_PIN);
  
  // Create JSON payload
  StaticJsonDocument<200> doc;
  doc["device_id"] = "esp32-001";
  doc["sensor_type"] = "soil_moisture";
  doc["value"] = sensorValue;
  doc["timestamp"] = millis();

  String jsonPayload;
  serializeJson(doc, jsonPayload);

  // Send data to API
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(apiUrl);
    http.addHeader("Content-Type", "application/json");

    int httpResponseCode = http.POST(jsonPayload);

    if (httpResponseCode > 0) {
      Serial.print("HTTP Response code: ");
      Serial.println(httpResponseCode);
      String response = http.getString();
      Serial.println(response);
    } else {
      Serial.print("Error code: ");
      Serial.println(httpResponseCode);
    }

    http.end();
  } else {
    Serial.println("WiFi Disconnected");
  }

  // Wait 5 seconds before next reading
  delay(5000);
}

