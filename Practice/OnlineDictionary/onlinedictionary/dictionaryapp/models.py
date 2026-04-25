from django.db import models

# Create your models here.
class OnlineDict(models.Model):
    letter = models.CharField(max_length=1)
    word = models.CharField(max_length=30)
    definition = models.CharField(max_length=50)
    example = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.letter} - {self.word}"
