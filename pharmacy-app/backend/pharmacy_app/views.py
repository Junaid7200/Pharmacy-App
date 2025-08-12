from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from .models import Medicine
from .serializers import MedicineSerializer

@method_decorator(csrf_exempt, name='dispatch')
class MedicineViewSet(viewsets.ModelViewSet):
    queryset = Medicine.objects.all()
    serializer_class = MedicineSerializer
    
    def create(self, request, *args, **kwargs):
        print("Creating medicine with data:", request.data)
        return super().create(request, *args, **kwargs)
        
    def update(self, request, *args, **kwargs):
        print("Updating medicine with data:", request.data)
        return super().update(request, *args, **kwargs)
