from django.db import models
from django.conf import settings
from services.models import Service


class Provider(models.Model):
    user         = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    service      = models.ForeignKey(Service, on_delete=models.CASCADE)
    location     = models.CharField(max_length=255)
    bio          = models.TextField(blank=True, default='')
    experience   = models.PositiveIntegerField(default=0, help_text='Years of experience')
    hourly_rate  = models.DecimalField(max_digits=7, decimal_places=2, default=0)
    is_available = models.BooleanField(default=True)
    is_approved  = models.BooleanField(default=False)  # admin must approve

    def avg_rating(self):
        from reviews.models import Review
        reviews = Review.objects.filter(provider=self)
        if not reviews.exists():
            return None
        return round(sum(r.rating for r in reviews) / reviews.count(), 1)

    def total_jobs(self):
        return self.request_set.filter(status='completed').count()

    def __str__(self):
        return f"{self.user.username} ({self.service.name})"
