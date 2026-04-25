from django.shortcuts import render, redirect
from .models import OnlineDict
from .forms import LetterForm
from django.contrib import messages
from django.shortcuts import render, get_object_or_404


# Create your views here.

def dashboard(request):
    form = LetterForm(request.POST or None)

    if form.is_valid():
        form.save()
        all_items = OnlineDict.objects.all().order_by('letter')
        messages.success(request, ('New item added..'))
        return render(request, 'index.html', {'all_items':all_items})
    else:
        all_items = OnlineDict.objects.all()
        return render(request, 'index.html', {'all_items':all_items})

def detail(request, id):
    item = get_object_or_404(OnlineDict, id=id)
    return render(request, 'detail.html', {'item': item})