import os
import django
import random

# Setup Django Environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'edupulse_backend.settings')
django.setup()

from api.models import Student, Subject, Marks

def seed_data():
    # Clear existing data
    print("Clearing existing data...")
    Marks.objects.all().delete()
    Subject.objects.all().delete()
    Student.objects.all().delete()

    # Subjects
    subjects_data = [
        {"name": "Data Structures", "code": "CS101"},
        {"name": "Operating Systems", "code": "CS201"},
        {"name": "Machine Learning", "code": "CS301"},
        {"name": "Database Management", "code": "CS102"},
        {"name": "Computer Networks", "code": "CS202"},
    ]
    
    subjects = []
    for s_info in subjects_data:
        subj = Subject.objects.create(name=s_info['name'], code=s_info['code'])
        subjects.append(subj)

    print(f"Created {len(subjects)} subjects.")

    # Students
    students_data = [
        {"name": "Aman Gupta", "email": "aman@college.edu", "password": "123", "attendance": 85, "midsem1": 22, "midsem2": 24, "internal": 35, "cgpa": 8.2},
        {"name": "Rohan Sharma", "email": "rohan@college.edu", "password": "123", "attendance": 65, "midsem1": 12, "midsem2": 15, "internal": 22, "cgpa": 6.8},
        {"name": "Ananya Roy", "email": "ananya@college.edu", "password": "123", "attendance": 92, "midsem1": 27, "midsem2": 28, "internal": 38, "cgpa": 9.5},
        {"name": "Sneha Patil", "email": "sneha@college.edu", "password": "123", "attendance": 78, "midsem1": 18, "midsem2": 19, "internal": 28, "cgpa": 7.4},
        {"name": "Vikram Singh", "email": "vikram@college.edu", "password": "123", "attendance": 55, "midsem1": 10, "midsem2": 11, "internal": 18, "cgpa": 5.9},
    ]

    for s_info in students_data:
        student = Student.objects.create(
            name=s_info['name'],
            email=s_info['email'],
            password=s_info['password'],
            attendance=s_info['attendance'],
            midsem1=s_info['midsem1'],
            midsem2=s_info['midsem2'],
            internal=s_info['internal'],
            cgpa=s_info['cgpa']
        )
        # Random marks for each subject
        for subj in subjects:
            # For students with low cgpa, give lower marks to create some "Weak Subjects"
            if s_info['cgpa'] < 7:
                marks = random.randint(25, 55)
            else:
                marks = random.randint(60, 95)
                
            Marks.objects.create(student=student, subject=subj, marks_obtained=marks)

    print(f"Seed complete. Populated {len(students_data)} students.")

if __name__ == "__main__":
    seed_data()
