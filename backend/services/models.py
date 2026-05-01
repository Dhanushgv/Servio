from django.db import models

CATEGORY_CHOICES = (
    ('cleaning',    'Cleaning'),
    ('plumbing',    'Plumbing'),
    ('electrical',  'Electrical'),
    ('carpentry',   'Carpentry'),
    ('painting',    'Painting'),
    ('appliance',   'Appliance Repair'),
    ('pest',        'Pest Control'),
    ('other',       'Other'),
)

class Service(models.Model):
    name        = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    category    = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='other')
    icon        = models.CharField(max_length=50, blank=True, default='wrench')  # lucide icon name
    base_price  = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    duration_hrs = models.DecimalField(max_digits=4, decimal_places=1, default=1)  # estimated hours

    def __str__(self):
        return self.name
