from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Review
from .serializers import ReviewSerializer
from requests.models import Request


class ReviewListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/reviews/?provider=<id>  — list reviews for a provider
    POST /api/reviews/                — customer submits a review after completion
    Body: { provider, request, rating, comment }
    """
    serializer_class   = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs          = Review.objects.select_related('customer', 'provider').all()
        provider_id = self.request.query_params.get('provider')
        if provider_id:
            qs = qs.filter(provider_id=provider_id)
        return qs.order_by('-created_at')

    def create(self, request, *args, **kwargs):
        # Validate: request must be completed and belong to this customer
        req_id = request.data.get('request')
        try:
            booking = Request.objects.get(id=req_id, user=request.user, status='completed')
        except Request.DoesNotExist:
            return Response(
                {'detail': 'You can only review completed bookings that belong to you.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        # Prevent duplicate reviews
        if Review.objects.filter(request=booking).exists():
            return Response(
                {'detail': 'You have already reviewed this booking.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(customer=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
