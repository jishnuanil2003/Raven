from django.db import models

# Create your models here.
class FavouriteMovieGenereModel(models.Model):
    genre = models.CharField(max_length=50)

    def __str__(self):
        return self.genre