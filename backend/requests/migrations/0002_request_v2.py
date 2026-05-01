from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [('requests', '0001_initial')]

    operations = [
        migrations.AddField(model_name='request', name='scheduled_date',
            field=models.DateField(null=True, blank=True)),
        migrations.AddField(model_name='request', name='scheduled_time',
            field=models.TimeField(null=True, blank=True)),
        migrations.AddField(model_name='request', name='total_price',
            field=models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)),
        migrations.AlterField(model_name='request', name='status',
            field=models.CharField(max_length=20, default='pending',
                choices=[('pending','Pending'),('accepted','Accepted'),
                         ('completed','Completed'),('cancelled','Cancelled')])),
    ]
