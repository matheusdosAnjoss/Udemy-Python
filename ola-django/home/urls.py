# from django.urls import path

# from home import views as home_views
# from blog import views as blog_views
# from . import views

from django.urls import path
from home import views as home_views


app_name = 'home'

urlpatterns = [
    path('', home_views.home, name='home'),
]