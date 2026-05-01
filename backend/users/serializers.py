from rest_framework import serializers
from .models import User


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model  = User
        fields = ['id', 'username', 'role', 'phone', 'is_staff', 'is_superuser']


class SignupSerializer(serializers.ModelSerializer):
    class Meta:
        model  = User
        fields = ['id', 'username', 'password', 'role', 'phone']
        extra_kwargs = {
            'password': {'write_only': True, 'min_length': 8},
            'role':     {'required': False},
            'phone':    {'required': False, 'allow_blank': True},
        }

    def create(self, validated_data):
        username = validated_data.pop('username')
        password = validated_data.pop('password')
        return User.objects.create_user(username, password=password, **validated_data)
