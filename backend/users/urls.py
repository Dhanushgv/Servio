from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import SignupView, MeView, UserListView

urlpatterns = [
    path('', UserListView.as_view()),                  # GET  /api/users/
    path('signup/', SignupView.as_view()),              # POST /api/users/signup/
    path('login/', TokenObtainPairView.as_view()),     # POST /api/users/login/
    path('token/refresh/', TokenRefreshView.as_view()),# POST /api/users/token/refresh/
    path('me/', MeView.as_view()),                     # GET  /api/users/me/
]
