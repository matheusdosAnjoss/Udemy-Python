from django.shortcuts import render


# Create your views here.
def home(request):
    print('Home')

    context = {
        'text': 'Estamos na home, Bem vindo!',
        'title': 'Home',
    }


    return render(
        request,
        'home/index.html',
        context,
    )
