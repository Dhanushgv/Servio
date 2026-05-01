from rest_framework import serializers
from .models import Request


class RequestSerializer(serializers.ModelSerializer):
    service_name      = serializers.CharField(source='service.name', read_only=True)
    service_icon      = serializers.CharField(source='service.icon', read_only=True)
    username          = serializers.CharField(source='user.username', read_only=True)
    provider_username = serializers.CharField(
        source='assigned_provider.user.username', read_only=True, default=None
    )
    has_review        = serializers.SerializerMethodField()

    class Meta:
        model  = Request
        fields = [
            'id', 'user', 'username',
            'service', 'service_name', 'service_icon',
            'description', 'location',
            'scheduled_date', 'scheduled_time',
            'total_price',
            'status',
            'assigned_provider', 'provider_username',
            'has_review',
            'created_at',
        ]
        read_only_fields = ['user', 'status', 'total_price', 'created_at']

    def get_has_review(self, obj):
        from reviews.models import Review
        return Review.objects.filter(request=obj).exists()
