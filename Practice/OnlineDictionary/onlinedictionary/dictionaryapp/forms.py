from django import forms
from .models import OnlineDict

class LetterForm(forms.ModelForm):
    class Meta:
        model = OnlineDict
        fields = '__all__'