import spacy
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

# Load spaCy NLP model (make sure to run: python -m spacy download en_core_web_sm)
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    # Fallback if model is not downloaded yet
    import subprocess
    subprocess.run(["python", "-m", "spacy", "download", "en_core_web_sm"])
    nlp = spacy.load("en_core_web_sm")

# Load Sentence Transformer model
# Using a lightweight, fast model suitable for semantic similarity
model = SentenceTransformer('all-MiniLM-L6-v2')

def extract_skills(text):
    """
    Extract potential skills using NER and Noun Chunks.
    This is a basic implementation. For production, a predefined dictionary or 
    a custom trained NER model for IT/Business skills would be used.
    """
    doc = nlp(text.lower())
    skills = set()
    
    # Simple extraction based on noun chunks
    for chunk in doc.noun_chunks:
        if len(chunk.text.split()) <= 2:  # Most skills are 1-2 words
            skills.add(chunk.text.strip())
            
    # And specifically identifying entities
    for ent in doc.ents:
        if ent.label_ in ["ORG", "PRODUCT"]:
            skills.add(ent.text.lower())
            
    return list(skills)

def analyze_match(resume_text, job_description):
    """
    Compare resume text with job description using Sentence Transformers and Cosine Similarity.
    """
    # Generate embeddings
    embeddings = model.encode([resume_text, job_description])
    
    # Calculate cosine similarity
    similarity = cosine_similarity([embeddings[0]], [embeddings[1]])[0][0]
    
    # Scale to 0-100 score
    match_score = round(float(similarity) * 100)
    
    # Simple gap analysis
    jd_skills = set(extract_skills(job_description))
    resume_skills = set(extract_skills(resume_text))
    
    missing_skills = list(jd_skills - resume_skills)
    
    # Sort and return top 10 missing skills to avoid overwhelming response
    missing_skills = sorted(missing_skills)[:10]
    
    suggestions = []
    if match_score < 50:
        suggestions.append("Your resume lacks significant keywords from the job description.")
    if len(missing_skills) > 5:
        suggestions.append("Consider adding projects that utilize the missing skills.")
    
    return {
        "match_score": match_score,
        "missing_skills": missing_skills,
        "suggestions": suggestions
    }
