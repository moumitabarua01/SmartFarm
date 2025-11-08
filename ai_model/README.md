# SmartFarm AI Model

Machine Learning models and AI services for SmartFarm IoT system.

## Features

- Predictive analytics for farm data
- Image processing for crop monitoring
- Sensor data analysis
- Anomaly detection
- Model training and inference
- RESTful API for model serving

## Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- CUDA (optional, for GPU acceleration)

## Installation

1. **Navigate to the ai_model directory**
   ```bash
   cd ai_model
   ```

2. **Create a virtual environment**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment**
   
   On Windows:
   ```bash
   venv\Scripts\activate
   ```
   
   On Linux/Mac:
   ```bash
   source venv/bin/activate
   ```

4. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

5. **Set up environment variables** (optional)
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your configuration values.

## Project Structure

```
ai_model/
├── models/              # Trained model files
├── data/                # Training and test data
├── notebooks/           # Jupyter notebooks for analysis
├── src/
│   ├── training/       # Model training scripts
│   ├── inference/      # Model inference scripts
│   ├── preprocessing/ # Data preprocessing utilities
│   └── utils/          # Utility functions
├── requirements.txt     # Python dependencies
├── .env.example        # Environment variables template
├── .gitignore          # Git ignore file
└── README.md           # This file
```

## Usage

### Training a Model

```bash
python src/training/train_model.py
```

### Running Inference

```bash
python src/inference/predict.py --input data/test_data.csv
```

### Starting API Server

```bash
uvicorn src.api.main:app --reload --port 8001
```

### Using Jupyter Notebooks

```bash
jupyter notebook
```

Navigate to `http://localhost:8888` in your browser.

## Environment Variables

Create a `.env` file in the ai_model directory with the following variables:

- `MODEL_PATH`: Path to saved model files
- `DATA_PATH`: Path to training data
- `API_HOST`: API server host (default: `localhost`)
- `API_PORT`: API server port (default: `8001`)
- `USE_GPU`: Enable GPU acceleration (default: `False`)

## Model Development

### Data Preprocessing

Data preprocessing utilities are in `src/preprocessing/`.

### Model Training

Training scripts are in `src/training/`. Models are saved to the `models/` directory.

### Model Evaluation

Use Jupyter notebooks in `notebooks/` for model evaluation and visualization.

## API Endpoints

When running the API server, the following endpoints are available:

- `POST /predict` - Make predictions
- `GET /health` - Health check
- `GET /models` - List available models

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

[Specify your license here]

## Support

For issues and questions, please open an issue in the repository.

