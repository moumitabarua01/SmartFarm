"""
Data loading and preprocessing utilities
"""
import pandas as pd
import numpy as np
from pathlib import Path
from utils.logger import logger


def load_data(file_path):
    """Load data from file"""
    logger.info(f"Loading data from {file_path}")
    
    # Check file extension
    file_path = Path(file_path)
    
    if file_path.suffix == '.csv':
        data = pd.read_csv(file_path)
    elif file_path.suffix == '.json':
        data = pd.read_json(file_path)
    elif file_path.suffix in ['.xlsx', '.xls']:
        data = pd.read_excel(file_path)
    else:
        raise ValueError(f"Unsupported file format: {file_path.suffix}")
    
    logger.info(f"Loaded {len(data)} rows and {len(data.columns)} columns")
    return data


def preprocess_data(data):
    """Preprocess the data"""
    logger.info("Preprocessing data...")
    
    # TODO: Implement preprocessing steps
    # 1. Handle missing values
    # 2. Encode categorical variables
    # 3. Normalize/scale features
    # 4. Feature engineering
    
    logger.info("Data preprocessing completed!")
    return data


def split_data(data, test_size=0.2, random_state=42):
    """Split data into train and test sets"""
    from sklearn.model_selection import train_test_split
    
    logger.info(f"Splitting data: test_size={test_size}")
    
    # TODO: Implement train/test split
    # train_data, test_data = train_test_split(data, test_size=test_size, random_state=random_state)
    
    logger.info("Data split completed!")
    return None, None

