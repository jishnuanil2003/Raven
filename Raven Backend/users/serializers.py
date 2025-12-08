from rest_framework import serializers
from .models import UserRegisterModel

class UserRegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserRegisterModel
        fields = '__all__'