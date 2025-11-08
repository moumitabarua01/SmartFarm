"""
API views for SmartFarm
"""
from django.http import JsonResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status


def home(request):
    """Root/home page view"""
    return JsonResponse({
        'message': 'Welcome to SmartFarm API',
        'status': 'success',
        'version': '1.0.0',
        'endpoints': {
            'api': '/api/',
            'sensors': '/api/sensors/',
            'irrigation': '/api/irrigation/',
            'admin': '/admin/',
        },
        'documentation': 'Visit /api/ for API information'
    })


@api_view(['GET'])
def api_root(request):
    """Root API endpoint"""
    return Response({
        'message': 'SmartFarm API is running!',
        'status': 'success',
        'version': '1.0.0',
        'endpoints': {
            'sensors': '/api/sensors/',
            'irrigation': '/api/irrigation/',
            'admin': '/admin/',
        }
    })


@api_view(['GET'])
def sensor_data(request):
    """Get sensor data"""
    # TODO: Replace with actual sensor data from database
    return Response({
        'moisture': 65,
        'temperature': 22.5,
        'humidity': 70,
        'timestamp': '2025-01-XX XX:XX:XX'
    })


@api_view(['GET', 'POST'])
def irrigation_status(request):
    """Get or update irrigation status"""
    if request.method == 'GET':
        # TODO: Get actual status from database
        return Response({
            'status': 'OFF',
            'mode': 'MANUAL'
        })
    elif request.method == 'POST':
        # TODO: Update irrigation status
        action = request.data.get('action', '')
        return Response({
            'message': f'Irrigation {action}',
            'status': action.upper(),
            'success': True
        })

