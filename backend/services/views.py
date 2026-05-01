from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from .models import Service
from .serializers import ServiceSerializer


class ServiceListView(generics.ListAPIView):
    """GET /api/services/ — list all services, filter by category"""
    serializer_class   = ServiceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs       = Service.objects.all()
        category = self.request.query_params.get('category')
        if category:
            qs = qs.filter(category=category)
        return qs


class ServiceAdminView(generics.CreateAPIView):
    """POST /api/services/admin/ — admin creates a service"""
    serializer_class   = ServiceSerializer
    permission_classes = [IsAdminUser]


class ServiceAdminDetailView(generics.RetrieveUpdateDestroyAPIView):
    """GET/PATCH/DELETE /api/services/admin/<id>/ — admin manages a service"""
    queryset           = Service.objects.all()
    serializer_class   = ServiceSerializer
    permission_classes = [IsAdminUser]
