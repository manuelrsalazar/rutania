from django.contrib import admin
from django.urls import path, include, re_path
from django.views.generic import TemplateView
from django.http import JsonResponse

# Simple health view (JSON)
def health(request):
    return JsonResponse({'status':'ok','service':'recommender-backend'})

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/items/', include('items.urls')),
    path('api/recommend/', include('recommend.urls')),
    path('', health, name='health'),              # <- raíz: JSON simple
    # Si en el futuro servís SPA desde Django, podes usar:
    # path('', TemplateView.as_view(template_name='index.html'), name='home'),
    # servir index.html en la raíz y atrapar todas las rutas del cliente (SPA)
    path('', TemplateView.as_view(template_name='index.html'), name='home'),
    re_path(r'^(?:.*)/?$', TemplateView.as_view(template_name='index.html')),
]
