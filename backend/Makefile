.PHONY: help install migrate run test clean

help:
	@echo "SmartFarm Django Project - Available Commands:"
	@echo "  make install    - Install dependencies"
	@echo "  make migrate    - Run database migrations"
	@echo "  make run        - Start development server"
	@echo "  make test       - Run tests"
	@echo "  make clean      - Clean Python cache files"

install:
	pip install -r requirements.txt

migrate:
	python manage.py migrate

makemigrations:
	python manage.py makemigrations

run:
	python manage.py runserver

test:
	python manage.py test

createsuperuser:
	python manage.py createsuperuser

collectstatic:
	python manage.py collectstatic --noinput

clean:
	find . -type d -name __pycache__ -exec rm -r {} +
	find . -type f -name "*.pyc" -delete
	find . -type f -name "*.pyo" -delete

setup: install migrate
	@echo "Setup completed!"

