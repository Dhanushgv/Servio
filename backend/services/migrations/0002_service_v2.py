from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [('services', '0001_initial')]

    operations = [
        migrations.AddField(model_name='service', name='category',
            field=models.CharField(max_length=20, default='other',
                choices=[('cleaning','Cleaning'),('plumbing','Plumbing'),
                         ('electrical','Electrical'),('carpentry','Carpentry'),
                         ('painting','Painting'),('appliance','Appliance Repair'),
                         ('pest','Pest Control'),('other','Other')])),
        migrations.AddField(model_name='service', name='icon',
            field=models.CharField(max_length=50, blank=True, default='wrench')),
        migrations.AddField(model_name='service', name='base_price',
            field=models.DecimalField(max_digits=8, decimal_places=2, default=0)),
        migrations.AddField(model_name='service', name='duration_hrs',
            field=models.DecimalField(max_digits=4, decimal_places=1, default=1)),
    ]
