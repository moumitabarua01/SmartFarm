"""
Logging utility for AI model operations
"""
import logging
import os
from pathlib import Path
from decouple import config

# Create logs directory if it doesn't exist
log_dir = Path("logs")
log_dir.mkdir(exist_ok=True)

# Configure logging
log_level = config('LOG_LEVEL', default='INFO')
log_file = config('LOG_FILE', default='./logs/ai_model.log')

logging.basicConfig(
    level=getattr(logging, log_level),
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler(log_file),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)

