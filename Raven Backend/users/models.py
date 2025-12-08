from django.db import models
import random

# Create your models here.
class UserRegisterModel(models.Model):
    name = models.CharField(max_length=50)
    mobile = models.IntegerField()

    def __str__(self):
        return f"{self.name} : {self.mobile}"

class OTPModel(models.Model):
    mobile = models.IntegerField()
    otp = models.CharField(max_length=4)
    created_at = models.DateTimeField(auto_now_add=True)

    def create_otp():
        return str(random.randint(1000,9999))
    
    def __str__(self):
        return f"{self.mobile}"
