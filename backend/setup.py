"""
Setup script for SmartFarm Django project.
This script helps initialize the project with necessary configurations.
"""
import os
import subprocess
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent


def create_env_file():
    """Create .env file from template if it doesn't exist."""
    env_file = BASE_DIR / '.env'
    env_template = BASE_DIR / 'env.template'
    
    if not env_file.exists():
        if env_template.exists():
            print("Creating .env file from template...")
            with open(env_template, 'r') as template:
                with open(env_file, 'w') as env:
                    env.write(template.read())
            print("✓ .env file created successfully!")
        else:
            print("Creating default .env file...")
            with open(env_file, 'w') as env:
                env.write("SECRET_KEY=django-insecure-change-this-in-production\n")
                env.write("DEBUG=True\n")
                env.write("ALLOWED_HOSTS=localhost,127.0.0.1\n")
            print("✓ Default .env file created!")
    else:
        print("✓ .env file already exists.")


def install_dependencies():
    """Install Python dependencies from requirements.txt."""
    print("\nInstalling dependencies from requirements.txt...")
    try:
        subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-r', 'requirements.txt'])
        print("✓ Dependencies installed successfully!")
    except subprocess.CalledProcessError:
        print("✗ Error installing dependencies. Please install manually:")
        print("  pip install -r requirements.txt")
        return False
    return True


def run_migrations():
    """Run Django migrations."""
    print("\nRunning database migrations...")
    try:
        subprocess.check_call([sys.executable, 'manage.py', 'migrate'])
        print("✓ Migrations completed successfully!")
    except subprocess.CalledProcessError:
        print("✗ Error running migrations. Please run manually:")
        print("  python manage.py migrate")
        return False
    return True


def create_superuser_prompt():
    """Prompt user to create a superuser."""
    response = input("\nWould you like to create a superuser? (y/n): ")
    if response.lower() == 'y':
        try:
            subprocess.check_call([sys.executable, 'manage.py', 'createsuperuser'])
            print("✓ Superuser created successfully!")
        except subprocess.CalledProcessError:
            print("✗ Error creating superuser. You can create one later with:")
            print("  python manage.py createsuperuser")


def main():
    """Main setup function."""
    print("=" * 50)
    print("SmartFarm Django Project Setup")
    print("=" * 50)
    
    # Create .env file
    create_env_file()
    
    # Install dependencies
    if not install_dependencies():
        return
    
    # Run migrations
    if not run_migrations():
        return
    
    # Prompt for superuser creation
    create_superuser_prompt()
    
    print("\n" + "=" * 50)
    print("Setup completed successfully!")
    print("=" * 50)
    print("\nTo start the development server, run:")
    print("  python manage.py runserver")
    print("\nThe server will be available at http://127.0.0.1:8000/")


if __name__ == '__main__':
    main()

