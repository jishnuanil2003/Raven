from django.shortcuts import render
from rest_framework.views import APIView
from .models import FavouriteMovieGenereModel
from .serializers import FavouriteMovieGenereSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

# Create your views here.
class FavouriteGenereView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self,request):
        serializer = FavouriteMovieGenereSerializer(data = request.data)
        if serializer.is_valid():
            serializer.save()
            return Response("Favourite genre is added",status=status.HTTP_201_CREATED)
        return Response("Adding favourite genre failed",status=status.HTTP_400_BAD_REQUEST)