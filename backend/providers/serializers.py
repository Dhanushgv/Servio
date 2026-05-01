from rest_framework import serializers
from .models import Provider


class ProviderSerializer(serializers.ModelSerializer):
    username     = serializers.CharField(source='user.username', read_only=True)
    service_name = serializers.CharField(source='service.name', read_only=True)
    avg_rating   = serializers.SerializerMethodField()
    total_jobs   = serializers.SerializerMethodField()

    class Meta:
        model  = Provider
        fields = [
            'id', 'user', 'username',
            'service', 'service_name',
            'location', 'bio', 'experience', 'hourly_rate',
            'is_available', 'is_approved',
            'avg_rating', 'total_jobs',
        ]
        extra_kwargs = {
            'user':        {'read_only': True},
            'is_approved': {'read_only': True},  # only admin sets this
        }

    def get_avg_rating(self, obj):
        return obj.avg_rating()

    def get_total_jobs(self, obj):
        return obj.total_jobs()
