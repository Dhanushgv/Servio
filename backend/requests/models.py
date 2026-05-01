from django.db import models
from django.conf import settings
from services.models import Service
from providers.models import Provider


class Request(models.Model):
    STATUS_CHOICES = (
        ('pending',   'Pending'),
        ('accepted',  'Accepted'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    )

    user              = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    service           = models.ForeignKey(Service, on_delete=models.CASCADE)
    assigned_provider = models.ForeignKey(Provider, on_delete=models.SET_NULL, null=True, blank=True)
    description       = models.TextField()
    location          = models.CharField(max_length=255)
    scheduled_date    = models.DateField(null=True, blank=True)
    scheduled_time    = models.TimeField(null=True, blank=True)
    total_price       = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    status            = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at        = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} → {self.service.name} [{self.status}]"
