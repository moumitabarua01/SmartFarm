.PHONY: help install train predict api clean

help:
	@echo "SmartFarm AI Model - Available Commands:"
	@echo "  make install    - Install dependencies"
	@echo "  make train      - Train the model"
	@echo "  make predict    - Run predictions"
	@echo "  make api        - Start API server"
	@echo "  make notebook   - Start Jupyter notebook"
	@echo "  make clean      - Clean Python cache files"

install:
	pip install -r requirements.txt

train:
	python src/training/train_model.py

predict:
	python src/inference/predict.py

api:
	uvicorn src.api.main:app --reload --port 8001

notebook:
	jupyter notebook

clean:
	find . -type d -name __pycache__ -exec rm -r {} +
	find . -type f -name "*.pyc" -delete
	find . -type f -name "*.pyo" -delete

