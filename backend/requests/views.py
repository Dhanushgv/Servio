from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Request
from .serializers import RequestSerializer
from providers.models import Provider
from decimal import Decimal


class RequestListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/requests/ — customers see own requests, providers see assigned
    POST /api/requests/ — customers create request
    Body: { service, description, location, scheduled_date, scheduled_time, assigned_provider? }
    """
    serializer_class   = RequestSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'provider':
            try:
                provider = Provider.objects.get(user=user)
                return Request.objects.filter(
                    assigned_provider=provider
                ).select_related('service', 'user', 'assigned_provider__user').order_by('-created_at')
            except Provider.DoesNotExist:
                return Request.objects.none()
        return Request.objects.filter(
            user=user
        ).select_related('service', 'user', 'assigned_provider__user').order_by('-created_at')

    def perform_create(self, serializer):
        # Auto-calculate total price: service base_price * duration_hrs
        service       = serializer.validated_data.get('service')
        total_price   = Decimal(str(service.base_price)) * Decimal(str(service.duration_hrs))
        serializer.save(user=self.request.user, total_price=total_price)


class RequestDetailView(APIView):
    """
    GET    /api/requests/<id>/
    PATCH  /api/requests/<id>/ — provider: accept/complete | customer: cancel
    DELETE /api/requests/<id>/ — customer deletes pending request
    """
    permission_classes = [IsAuthenticated]

    def get_object(self, pk, user):
        try:
            if user.role == 'provider':
                provider = Provider.objects.get(user=user)
                return Request.objects.get(pk=pk, assigned_provider=provider)
            return Request.objects.get(pk=pk, user=user)
        except (Request.DoesNotExist, Provider.DoesNotExist):
            return None

    def get(self, request, pk):
        obj = self.get_object(pk, request.user)
        if not obj:
            return Response({'detail': 'Not found.'}, status=404)
        return Response(RequestSerializer(obj).data)

    def patch(self, request, pk):
        obj = self.get_object(pk, request.user)
        if not obj:
            return Response({'detail': 'Not found.'}, status=404)

        user       = request.user
        new_status = request.data.get('status')

        if user.role == 'provider':
            transitions = {'pending': 'accepted', 'accepted': 'completed'}
            if new_status not in transitions.values():
                return Response({'detail': 'Providers can only set status to "accepted" or "completed".'}, status=400)
            if transitions.get(obj.status) != new_status:
                return Response({'detail': f'Cannot move from "{obj.status}" to "{new_status}".'}, status=400)
            obj.status = new_status
            obj.save()
        else:
            if new_status == 'cancelled':
                if obj.status != 'pending':
                    return Response({'detail': 'Only pending requests can be cancelled.'}, status=400)
                obj.status = 'cancelled'
                obj.save()
            else:
                if obj.status != 'pending':
                    return Response({'detail': 'Only pending requests can be edited.'}, status=400)
                serializer = RequestSerializer(obj, data=request.data, partial=True)
                if serializer.is_valid():
                    serializer.save()
                    return Response(serializer.data)
                return Response(serializer.errors, status=400)

        return Response(RequestSerializer(obj).data)

    def delete(self, request, pk):
        obj = self.get_object(pk, request.user)
        if not obj:
            return Response({'detail': 'Not found.'}, status=404)
        if obj.status != 'pending':
            return Response({'detail': 'Only pending requests can be deleted.'}, status=400)
        obj.delete()
        return Response(status=204)


class AdminRequestListView(generics.ListAPIView):
    """GET /api/requests/admin/ — admin sees all requests"""
    serializer_class   = RequestSerializer
    permission_classes = [IsAdminUser]
    queryset           = Request.objects.select_related(
        'service', 'user', 'assigned_provider__user'
    ).order_by('-created_at')
