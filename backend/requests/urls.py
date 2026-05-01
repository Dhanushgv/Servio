from django.urls import path
from .views import RequestListCreateView, RequestDetailView, AdminRequestListView

urlpatterns = [
    path('',          RequestListCreateView.as_view()),  # GET/POST /api/requests/
    path('<int:pk>/', RequestDetailView.as_view()),      # GET/PATCH/DELETE /api/requests/<id>/
    path('admin/',    AdminRequestListView.as_view()),   # GET /api/requests/admin/
]
