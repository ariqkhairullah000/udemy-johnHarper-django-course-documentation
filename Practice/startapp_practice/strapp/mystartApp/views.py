from django.shortcuts import render, redirect
from .models import taskDb
from .forms import TaskForm
from django.contrib import messages

def home(request):

    if request.method == 'POST':
        form = TaskForm(request.POST or None)

        if form.is_valid():
            form.save()
            all_items = taskDb.objects.all()
            messages.success(request, ('New item added..'))
            return render(request, 'index.html', {'all_items':all_items})
    else:
        all_items = taskDb.objects.all()
        return render(request, 'index.html', {'all_items':all_items})

def delete(request, list_id):

    item = taskDb.objects.get(pk=list_id)
    item.delete()

    messages.success(request, ('Item Deleted...'))
    return redirect('home')