from django.urls import path
from .views import ServiceListView, ServiceAdminView, ServiceAdminDetailView

urlpatterns = [
    path('',              ServiceListView.as_view()),        # GET /api/services/
    path('admin/',        ServiceAdminView.as_view()),       # POST /api/services/admin/
    path('admin/<int:pk>/', ServiceAdminDetailView.as_view()), # PATCH/DELETE /api/services/admin/<id>/
]
