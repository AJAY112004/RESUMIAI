from django.db import models

class Analysis(models.Model):
    resume_id = models.CharField(max_length=255) # Reference to resumes collection
    job_description = models.TextField()
    match_score = models.IntegerField()
    missing_skills = models.JSONField(default=list)
    feedback = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "analysis"
        ordering = ["-created_at"]

    def __str__(self):
        return f"Analysis {self.id} - Score: {self.match_score}"
