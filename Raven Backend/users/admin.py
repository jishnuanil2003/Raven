from django.contrib import admin
from .models import UserRegisterModel,OTPModel

# Register your models here.
admin.site.register(UserRegisterModel)
admin.site.register(OTPModel)