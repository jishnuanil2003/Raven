from django.shortcuts import render
from rest_framework.views import APIView
from .models import UserRegisterModel , OTPModel
from .serializers import UserRegisterSerializer
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

# Create your views here.
class UserRegisterViews(APIView):
    permission_classes = [AllowAny]
    def get(self,request):
        objects = UserRegisterModel.objects.all()
        serializer = UserRegisterSerializer(objects, many=True)
        return Response(serializer.data,status=status.HTTP_200_OK)
    def post(self, request):
        serializer = UserRegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "New user created", "data": serializer.data},
                status=status.HTTP_201_CREATED
            )
        return Response(
        {"error": serializer.errors},
        status=status.HTTP_400_BAD_REQUEST
        )
    
class UserDataView(APIView):
    permission_classes = [IsAuthenticated]

    def get_object(self, pk):
        try:
            return UserRegisterModel.objects.get(pk=pk)
        except UserRegisterModel.DoesNotExist:
            return None

    def get(self, request, pk):
        user = self.get_object(pk)
        if user is None:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = UserRegisterSerializer(user)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, pk):
        user = self.get_object(pk)
        if user is None:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = UserRegisterSerializer(user, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "User updated successfully"}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, pk):
        user = self.get_object(pk)
        if user is None:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = UserRegisterSerializer(user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "User partially updated successfully"}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        user = self.get_object(pk)
        if user is None:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)
        user.delete()
        return Response({"message": "User deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
    

class SendOtp(APIView):
    def post(self,request):
        mobile = request.data.get("mobile")
        if not mobile:
            return Response("Mobile number is required",status=status.HTTP_400_BAD_REQUEST)
        try:
            user = UserRegisterModel.objects.get(mobile=mobile)
        except UserRegisterModel.DoesNotExist:
            return Response(
                "error: This mobile number is not registered",
                status=status.HTTP_404_NOT_FOUND
            )
        otp = OTPModel.create_otp()
        OTPModel.objects.create(mobile=mobile,otp=otp)

        print("OTP is : " ,otp)
        return Response({"message": "OTP sent successfully"}, status=status.HTTP_200_OK)
    

class VarifyOtp(APIView):
    def post(self,request):
        mobile = request.data.get("mobile")
        otp = request.data.get("otp")

        if not(mobile and otp):
            return Response("Mobile and OTP required")
        obj = OTPModel.objects.filter(mobile=mobile,otp=otp).last()

        if not obj:
            return Response("Invalid OTP",status=status.HTTP_401_UNAUTHORIZED)
        
        try:
            user = UserRegisterModel.objects.get(mobile=mobile)
            
        except UserRegisterModel.DoesNotExist:
            return Response(
                "error: This mobile number is not registered",
                status=status.HTTP_404_NOT_FOUND
            )
        refresh = RefreshToken.for_user(user)

        return Response({
            "message": "OTP verified",
            "token": {
                "refresh": str(refresh),
                "access": str(refresh.access_token)
            },
            "user_id": user.id
        })
