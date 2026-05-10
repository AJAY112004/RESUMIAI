from django.db import models

class Resume(models.Model):
    user_id = models.CharField(max_length=255, null=True, blank=True)
    filename = models.CharField(max_length=255)
    extracted_text = models.TextField()
    ats_score = models.IntegerField(default=0)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "resumes"
        ordering = ["-uploaded_at"]

    def __str__(self):
        return f"{self.filename} - {self.ats_score}"
