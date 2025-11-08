# SmartFarm IoT System

A comprehensive IoT system for smart farming with backend API, frontend dashboard, AI/ML models, and ESP32 sensor nodes.

## Project Overview

SmartFarm is a complete IoT solution for modern agriculture, featuring:

- **Backend API** - Django REST Framework for data management
- **Frontend Dashboard** - React-based web interface
- **AI/ML Models** - Predictive analytics and data processing
- **ESP32 Sensors** - Real-time sensor data collection

## Project Structure

```
SmartFarm/
├── backend/          # Django REST API
├── frontend/         # React frontend application
├── ai_model/         # Machine learning models
├── esp32_code/       # ESP32 firmware
└── README.md         # This file
```

## Quick Start

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

See [backend/README.md](backend/README.md) for detailed instructions.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

See [frontend/README.md](frontend/README.md) for detailed instructions.

### AI Model Setup

```bash
cd ai_model
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

See [ai_model/README.md](ai_model/README.md) for detailed instructions.

### ESP32 Setup

```bash
cd esp32_code
pio lib install
pio run --target upload
```

See [esp32_code/README.md](esp32_code/README.md) for detailed instructions.

## Features

### Backend
- RESTful API with Django REST Framework
- PostgreSQL database support
- CORS headers for cross-origin requests
- Celery for asynchronous tasks
- Redis for caching
- Docker support

### Frontend
- Modern React application with Vite
- Real-time data visualization
- Responsive design
- API integration
- React Router for navigation

### AI Model
- Predictive analytics
- Sensor data analysis
- Anomaly detection
- Model training and inference
- FastAPI for model serving

### ESP32
- WiFi connectivity
- Multiple sensor support
- MQTT communication
- HTTP API integration
- OTA update support

## Technology Stack

- **Backend**: Django 4.2, Django REST Framework, PostgreSQL, Redis, Celery
- **Frontend**: React 18, Vite, Axios, React Router
- **AI/ML**: TensorFlow, PyTorch, scikit-learn, FastAPI
- **Hardware**: ESP32, PlatformIO, Arduino Framework

## Development

### Prerequisites

- Python 3.8+
- Node.js 18+
- PlatformIO (for ESP32)
- PostgreSQL (optional)
- Redis (optional)

### Environment Variables

Each component has its own environment configuration:
- Backend: `backend/.env`
- Frontend: `frontend/.env`
- AI Model: `ai_model/.env`
- ESP32: `esp32_code/src/config.h`

See each component's README for configuration details.

## Docker Support

The backend includes Docker and Docker Compose configuration:

```bash
cd backend
docker-compose up
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

[Specify your license here]

## Support

For issues and questions, please open an issue in the repository.

## Authors

[Add author information here]

