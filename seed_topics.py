import os
import django
import random

# Setup Django Environment
# Assuming we are in the root directory
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'edupulse_backend.settings')
django.setup()

from api.models import Student, Subject, Topic, TopicMarks

def seed_topics():
    subjects = Subject.objects.all()
    students = Student.objects.all()
    
    if not subjects.exists():
        print("No subjects found. Please run seed_db.py first.")
        return

    topics_pool = {
        "Data Structures": ["Array", "Linked List", "Trees", "Graphs", "Hashing"],
        "Operating Systems": ["Process Management", "Memory Management", "File Systems", "Deadlocks"],
        "Machine Learning": ["Linear Regression", "Decision Trees", "Neural Networks", "Clustering"],
        "Database Management": ["SQL Queries", "Normalisation", "Indexing", "Transactions"],
        "Computer Networks": ["OSI Model", "TCP/IP", "Routing Protocols", "DNS"]
    }
    
    print("Seeding topics and topic-wise marks...")
    
    for subj in subjects:
        if subj.name in topics_pool:
            for t_name in topics_pool[subj.name]:
                topic, created = Topic.objects.get_or_create(subject=subj, name=t_name)
                
                # Assign marks for each student
                for student in students:
                    # check if already exists
                    if not TopicMarks.objects.filter(student=student, topic=topic).exists():
                        # Random marks
                        max_marks = 100.0
                        
                        # Tailor marks to student's general performance if possible
                        # We'll just go random with a bias for some weak topics
                        roll = random.random()
                        if roll < 0.2: # 20% Weak
                            marks_obtained = random.uniform(10, 48)
                        elif roll < 0.5: # 30% Average
                            marks_obtained = random.uniform(50, 68)
                        else: # 50% Strong
                            marks_obtained = random.uniform(72, 98)
                            
                        TopicMarks.objects.create(
                            student=student, 
                            topic=topic, 
                            marks_obtained=round(marks_obtained, 1),
                            max_marks=max_marks
                        )
    
    print("Topic marks seeded successfully!")

if __name__ == "__main__":
    seed_topics()
