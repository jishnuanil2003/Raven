from rest_framework import serializers
from .models import FavouriteMovieGenereModel

class FavouriteMovieGenereSerializer(serializers.ModelSerializer):
    class Meta:
        model = FavouriteMovieGenereModel
        fields = '__all__'

