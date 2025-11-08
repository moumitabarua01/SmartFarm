# SmartFarm Backend

A Django-based backend system for SmartFarm IoT application.

## Features

- Django REST Framework for API development
- PostgreSQL database support
- CORS headers for cross-origin requests
- Celery for asynchronous task processing
- Redis for caching and message broker
- Environment-based configuration

## Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- PostgreSQL (optional, SQLite is used by default)
- Redis (optional, for Celery tasks)

## Installation

1. **Clone the repository** (if applicable)
   ```bash
   git clone <repository-url>
   cd SmartFarm/backend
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

5. **Set up environment variables**
   ```bash
   cp env.template .env
   ```
   Edit `.env` file with your configuration values.
   
   Or use the setup script:
   ```bash
   python setup.py
   ```

6. **Run migrations**
   ```bash
   python manage.py migrate
   ```

7. **Create a superuser** (optional)
   ```bash
   python manage.py createsuperuser
   ```

8. **Run the development server**
   ```bash
   python manage.py runserver
   ```

The server will be running at `http://127.0.0.1:8000/`

## Project Structure

```
backend/
├── manage.py              # Django management script
├── requirements.txt       # Python dependencies
├── env.template          # Environment variables template
├── .env                  # Environment variables (create from template)
├── .gitignore            # Git ignore file
├── .dockerignore         # Docker ignore file
├── README.md             # This file
├── setup.py              # Automated setup script
├── Makefile              # Common commands
├── Dockerfile            # Docker configuration
├── docker-compose.yml    # Docker Compose configuration
└── SmartFarm/            # Project package
    ├── __init__.py
    ├── settings.py       # Django settings
    ├── urls.py          # URL configuration
    ├── wsgi.py          # WSGI configuration
    └── asgi.py          # ASGI configuration
```

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

- `SECRET_KEY`: Django secret key (required)
- `DEBUG`: Set to `True` for development, `False` for production
- `ALLOWED_HOSTS`: Comma-separated list of allowed hosts
- `DATABASE_URL`: Database connection string (optional, defaults to SQLite)
- `REDIS_URL`: Redis connection URL (optional, for Celery)

## Development

### Using Makefile Commands

For convenience, you can use the Makefile commands:

```bash
make help              # Show all available commands
make install          # Install dependencies
make migrate          # Run database migrations
make makemigrations   # Create new migrations
make run              # Start development server
make test             # Run tests
make createsuperuser  # Create admin superuser
make collectstatic    # Collect static files
make clean            # Clean Python cache files
make setup            # Install dependencies and run migrations
```

### Manual Commands

#### Running Tests
```bash
python manage.py test
```

#### Creating a New App
```bash
python manage.py startapp <app_name>
```

#### Making Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

#### Collecting Static Files
```bash
python manage.py collectstatic
```

## Docker Setup

### Using Docker Compose

1. **Build and start all services**
   ```bash
   docker-compose up --build
   ```

2. **Run migrations in Docker**
   ```bash
   docker-compose exec web python manage.py migrate
   ```

3. **Create superuser in Docker**
   ```bash
   docker-compose exec web python manage.py createsuperuser
   ```

4. **Stop all services**
   ```bash
   docker-compose down
   ```

### Using Dockerfile

1. **Build the image**
   ```bash
   docker build -t smartfarm-backend .
   ```

2. **Run the container**
   ```bash
   docker run -p 8000:8000 smartfarm-backend
   ```

## API Documentation

API documentation will be available at `/api/docs/` once Django REST Framework is configured.

## Contributing

1. Create a feature branch
2. Make your changes
3. Write tests for new features
4. Submit a pull request

## License

[Specify your license here]

## Support

For issues and questions, please open an issue in the repository.

