#ifndef WIFI_MANAGER_H
#define WIFI_MANAGER_H

#include <WiFi.h>
#include <Arduino.h>

class WiFiManager {
private:
    const char* ssid;
    const char* password;
    unsigned long lastReconnectAttempt;
    static const unsigned long RECONNECT_INTERVAL = 30000; // 30 seconds

public:
    WiFiManager(const char* ssid, const char* password);
    bool connect();
    bool isConnected();
    void reconnect();
    void loop();
    IPAddress getIP();
};

#endif // WIFI_MANAGER_H

