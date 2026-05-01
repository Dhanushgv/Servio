from django.db import models
from django.conf import settings
from django.core.validators import MinValueValidator, MaxValueValidator
from providers.models import Provider


class Review(models.Model):
    customer  = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    provider  = models.ForeignKey(Provider, on_delete=models.CASCADE, related_name='reviews')
    request   = models.OneToOneField('requests.Request', on_delete=models.CASCADE)
    rating    = models.PositiveSmallIntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)])
    comment   = models.TextField(blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.customer.username} → {self.provider} ({self.rating}★)"
