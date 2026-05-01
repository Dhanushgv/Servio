from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Provider
from .serializers import ProviderSerializer


class ProviderListView(generics.ListAPIView):
    """
    GET /api/providers/
    GET /api/providers/?service=<id>
    GET /api/providers/?available=true
    Only returns APPROVED providers to customers.
    """
    serializer_class   = ProviderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = Provider.objects.select_related('user', 'service').filter(is_approved=True)
        service_id = self.request.query_params.get('service')
        if service_id:
            qs = qs.filter(service_id=service_id)
        available = self.request.query_params.get('available')
        if available and available.lower() == 'true':
            qs = qs.filter(is_available=True)
        return qs


class ProviderProfileView(APIView):
    """
    GET   /api/providers/me/  — get my provider profile
    POST  /api/providers/me/  — create profile (first time setup)
    PATCH /api/providers/me/  — update profile
    """
    permission_classes = [IsAuthenticated]

    def get_object(self):
        try:
            return Provider.objects.select_related('user', 'service').get(user=self.request.user)
        except Provider.DoesNotExist:
            return None

    def get(self, request):
        provider = self.get_object()
        if not provider:
            return Response({'detail': 'Provider profile not found.'}, status=404)
        return Response(ProviderSerializer(provider).data)

    def post(self, request):
        if Provider.objects.filter(user=request.user).exists():
            return Response({'detail': 'Profile already exists. Use PATCH to update.'}, status=400)
        serializer = ProviderSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user, is_approved=False)
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)

    def patch(self, request):
        provider = self.get_object()
        if not provider:
            return Response({'detail': 'Profile not found. Use POST to create one.'}, status=404)
        serializer = ProviderSerializer(provider, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)


class ProviderEarningsView(APIView):
    """GET /api/providers/earnings/ — provider sees their earnings summary"""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            provider = Provider.objects.get(user=request.user)
        except Provider.DoesNotExist:
            return Response({'detail': 'Provider profile not found.'}, status=404)

        from requests.models import Request as ServiceRequest
        completed = ServiceRequest.objects.filter(
            assigned_provider=provider, status='completed'
        ).select_related('service')

        total_earnings = sum(
            r.total_price for r in completed if r.total_price
        )
        return Response({
            'total_jobs':     completed.count(),
            'total_earnings': float(total_earnings),
            'avg_rating':     provider.avg_rating(),
            'recent_jobs': [
                {
                    'id':           r.id,
                    'service':      r.service.name,
                    'customer':     r.user.username,
                    'location':     r.location,
                    'scheduled_date': str(r.scheduled_date) if r.scheduled_date else None,
                    'total_price':  float(r.total_price) if r.total_price else None,
                    'status':       r.status,
                }
                for r in completed.order_by('-created_at')[:5]
            ]
        })


class AdminProviderListView(generics.ListAPIView):
    """GET /api/providers/admin/ — admin sees ALL providers including unapproved"""
    serializer_class   = ProviderSerializer
    permission_classes = [IsAdminUser]
    queryset           = Provider.objects.select_related('user', 'service').all()


class AdminProviderApproveView(APIView):
    """PATCH /api/providers/admin/<id>/approve/ — admin approves or rejects a provider"""
    permission_classes = [IsAdminUser]

    def patch(self, request, pk):
        try:
            provider = Provider.objects.get(pk=pk)
        except Provider.DoesNotExist:
            return Response({'detail': 'Provider not found.'}, status=404)

        action = request.data.get('action')  # 'approve' or 'reject'
        if action == 'approve':
            provider.is_approved = True
            provider.save()
            return Response({'detail': 'Provider approved.', **ProviderSerializer(provider).data})
        elif action == 'reject':
            provider.is_approved = False
            provider.save()
            return Response({'detail': 'Provider rejected.', **ProviderSerializer(provider).data})
        return Response({'detail': 'action must be "approve" or "reject".'}, status=400)
