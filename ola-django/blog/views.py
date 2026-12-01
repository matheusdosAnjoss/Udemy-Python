from django.shortcuts import render


# Create your views here.
def blog(request):
    print('blog')

    
    context = {
        'text': 'Estamos no Blog, Bem vindo!',
        'title': 'Site do Blog',
    }

    return render(
        request,
        'blog/index.html',
        context
    )

def exemplo(request):
    print('exemplo')

    context = {
        'text': 'Estamos no Exemplo, Bem vindo!'
    }

    return render(
        request,
        'blog/exemplo.html',
        context,
    )
