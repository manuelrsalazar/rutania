from django.db import models

class Item(models.Model):
    id = models.CharField(max_length=64, primary_key=True)
    title = models.CharField(max_length=200)
    tags = models.JSONField(default=list)        # requiere Django 3.1+; guarda lista
    price = models.FloatField(default=0.0)
    rating = models.FloatField(default=0.0)
    metadata = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
