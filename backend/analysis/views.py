from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from bson.objectid import ObjectId
from utils.db import resumes_collection, analysis_collection
from ai_engine.nlp import analyze_match
import datetime

class AnalyzeResumeView(APIView):
    def post(self, request, *args, **kwargs):
        resume_id = request.data.get('resume_id')
        job_description = request.data.get('job_description')

        if not resume_id or not job_description:
            return Response({"error": "resume_id and job_description are required."}, status=status.HTTP_400_BAD_REQUEST)

        # Fetch resume from DB
        try:
            resume = resumes_collection.find_one({"_id": ObjectId(resume_id)})
        except:
            return Response({"error": "Invalid resume ID format."}, status=status.HTTP_400_BAD_REQUEST)

        if not resume:
            return Response({"error": "Resume not found."}, status=status.HTTP_404_NOT_FOUND)

        extracted_text = resume.get("extracted_text", "")
        
        # Run NLP Analysis
        try:
            analysis_result = analyze_match(extracted_text, job_description)
        except Exception as e:
            return Response({"error": f"AI Engine failed: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        # Store Analysis
        analysis_doc = {
            "resume_id": str(resume_id),
            "job_description": job_description,
            "match_score": analysis_result["match_score"],
            "missing_skills": analysis_result["missing_skills"],
            "feedback": analysis_result["suggestions"],
            "created_at": datetime.datetime.now(datetime.timezone.utc)
        }
        
        inserted = analysis_collection.insert_one(analysis_doc)

        return Response({
            "analysis_id": str(inserted.inserted_id),
            "match_score": analysis_result["match_score"],
            "missing_skills": analysis_result["missing_skills"],
            "suggestions": analysis_result["suggestions"]
        }, status=status.HTTP_200_OK)
