import pdfplumber
import docx
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework import status
from utils.db import resumes_collection
import datetime

class ResumeUploadView(APIView):
    parser_classes = (MultiPartParser, FormParser)

    def post(self, request, *args, **kwargs):
        file = request.FILES.get('file')
        if not file:
            return Response({"error": "No file uploaded."}, status=status.HTTP_400_BAD_REQUEST)

        # Basic validation
        if not (file.name.endswith('.pdf') or file.name.endswith('.docx')):
            return Response({"error": "Only PDF or DOCX files are allowed."}, status=status.HTTP_400_BAD_REQUEST)

        extracted_text = ""
        try:
            if file.name.endswith('.pdf'):
                with pdfplumber.open(file) as pdf:
                    for page in pdf.pages:
                        extracted_text += page.extract_text() + "\n"
            elif file.name.endswith('.docx'):
                doc = docx.Document(file)
                for para in doc.paragraphs:
                    extracted_text += para.text + "\n"
        except Exception as e:
            return Response({"error": f"Failed to parse file: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        # Dummy ATS Score for initial upload
        ats_score = min(len(extracted_text) // 100, 100)

        # Store in MongoDB
        resume_data = {
            "filename": file.name,
            "extracted_text": extracted_text.strip(),
            "ats_score": ats_score,
            "uploaded_at": datetime.datetime.now(datetime.timezone.utc)
        }
        
        result = resumes_collection.insert_one(resume_data)

        return Response({
            "message": "Resume uploaded successfully.",
            "resume_id": str(result.inserted_id),
            "ats_score": ats_score
        }, status=status.HTTP_201_CREATED)

class ResumeHistoryView(APIView):
    def get(self, request):
        resumes = list(resumes_collection.find({}, {"extracted_text": 0}).sort("uploaded_at", -1))
        for r in resumes:
            r["_id"] = str(r["_id"])
        return Response(resumes, status=status.HTTP_200_OK)
