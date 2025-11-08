.PHONY: help build upload monitor clean

help:
	@echo "SmartFarm ESP32 - Available Commands:"
	@echo "  make build     - Build the project"
	@echo "  make upload    - Upload to ESP32"
	@echo "  make monitor   - Monitor serial output"
	@echo "  make clean     - Clean build files"
	@echo "  make all       - Build, upload, and monitor"

build:
	pio run

upload:
	pio run --target upload

monitor:
	pio device monitor

clean:
	pio run --target clean

all: build upload monitor

