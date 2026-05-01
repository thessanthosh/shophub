from django.db import models

class Product(models.Model):
    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=200)
    price = models.FloatField()
    image = models.TextField()
    description = models.TextField()

    class Meta:
        db_table = 'products'

    def __str__(self):
        return self.name