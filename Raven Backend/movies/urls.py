from django.urls import path
from .views import FavouriteGenereView

urlpatterns = [
    path('favourite/genere',FavouriteGenereView.as_view(),name='fav_genere')
]
