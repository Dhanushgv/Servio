from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [('providers', '0001_initial')]

    operations = [
        migrations.AddField(model_name='provider', name='bio',
            field=models.TextField(blank=True, default='')),
        migrations.AddField(model_name='provider', name='experience',
            field=models.PositiveIntegerField(default=0)),
        migrations.AddField(model_name='provider', name='hourly_rate',
            field=models.DecimalField(max_digits=7, decimal_places=2, default=0)),
        migrations.AddField(model_name='provider', name='is_approved',
            field=models.BooleanField(default=False)),
    ]
