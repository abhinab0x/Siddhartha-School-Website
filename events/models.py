from django.db import models

class Event(models.Model):
    # Match the filters present in your template tabs
    EVENT_TYPE_CHOICES = [
        ('academic', 'Academic'),
        ('exam', 'Exam'),
        ('cultural', 'Cultural'),
        ('sports', 'Sports'),
        ('meeting', 'Meeting'),
    ]

    title = models.CharField(max_length=200)
    event_date = models.DateField()
    start_time = models.TimeField(null=True, blank=True)
    location = models.CharField(max_length=200, default="School Campus")
    description = models.TextField(blank=True, null=True) # Allowed blank so it's optional
    is_holiday = models.BooleanField(default=False)
    
    # Add this field!
    event_type = models.CharField(
        max_length=20, 
        choices=EVENT_TYPE_CHOICES, 
        default='academic'
    )

    def __str__(self):
        return f"{self.title} - {self.event_date}"