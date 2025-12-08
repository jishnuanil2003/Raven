from django.urls import path
from .views import UserRegisterViews,UserDataView,SendOtp,VarifyOtp
from rest_framework_simplejwt.views import (TokenObtainPairView,TokenRefreshView)
urlpatterns = [
    # normal api paths 
    path('auth/register',UserRegisterViews.as_view(),name="user_register"), #user register 
    path('user/profile',UserDataView.as_view(),name='user_data'),  #user detail fetch

    # jwt auth token
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'), #user token obtain
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'), #token refresh 

    path("send-otp", SendOtp.as_view(), name="send-otp"),
    path("verify-otp", VarifyOtp.as_view(), name="verify-otp"),
]
