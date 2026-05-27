import joblib
import os
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action, api_view
from .models import Student, Subject, Marks, Topic, TopicMarks
from .serializers import StudentSerializer, SubjectSerializer, MarksSerializer, TopicSerializer, TopicMarksSerializer

# Load the regression model
MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'student_model.pkl')
model = joblib.load(MODEL_PATH)

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

    @action(detail=True, methods=['get'])
    def predict_performance(self, request, pk=None):
        student = self.get_object()
        
        # Input features: attendance, midsem1, midsem2, internal
        features = [[student.attendance, student.midsem1, student.midsem2, student.internal]]
        prediction = model.predict(features)[0]
        
        # Risk classification based on predicted total (scaled appropriately)
        risk_level = "Low"
        if prediction < 50:
            risk_level = "High"
        elif prediction < 75:
            risk_level = "Medium"

        # Identify weak subjects (marks < 40 in that subject)
        weak_subjects_list = []
        for mark in student.marks.all():
            if mark.marks_obtained < 40:
                weak_subjects_list.append({
                    'subject': mark.subject.name,
                    'marks': mark.marks_obtained,
                    'suggestion': f"Practise past papers for {mark.subject.name} and review fundamental concepts."
                })

        from django.db.models import Avg
        class_avg_attendance = Student.objects.aggregate(Avg('attendance'))['attendance__avg'] or 0

        return Response({
            'name': student.name,
            'predicted_marks': round(prediction, 2),
            'risk_level': risk_level,
            'weak_subjects': weak_subjects_list,
            'attendance': student.attendance,
            'class_avg_attendance': round(class_avg_attendance, 2)
        })

    @action(detail=True, methods=['get'])
    def dashboard(self, request, pk=None):
        student = self.get_object()
        
        # 1. Prediction logic (reusing existing model)
        features = [[student.attendance, student.midsem1, student.midsem2, student.internal]]
        prediction = model.predict(features)[0]
        
        # 2. Risk classification
        risk_level = "Low"
        if prediction < 50:
            risk_level = "High"
        elif prediction < 75:
            risk_level = "Medium"

        # 3. Subject-wise marks
        subjects_data = []
        for mark in student.marks.all():
            subjects_data.append({
                "subject": mark.subject.name,
                "marks": mark.marks_obtained
            })

        # 4. Topic-wise performance
        topics_data = []
        topic_marks = TopicMarks.objects.filter(student=student)
        for tm in topic_marks:
            percentage = (tm.marks_obtained / tm.max_marks) * 100
            topics_data.append({
                "topic": tm.topic.name,
                "percentage": round(percentage, 2)
            })

        return Response({
            "name": student.name,
            "predicted_marks": round(prediction, 2),
            "risk_level": risk_level,
            "attendance": student.attendance,
            "subjects": subjects_data,
            "topics": topics_data
        })

    @action(detail=False, methods=['post'])
    def login(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        try:
            student = Student.objects.get(email=email, password=password)
            serializer = self.get_serializer(student)
            return Response(serializer.data)
        except Student.DoesNotExist:
            return Response({"error": "Invalid email or password"}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['post'])
    def register(self, request):
        email = request.data.get('email')
        if Student.objects.filter(email=email).exists():
            return Response({"error": "Email already registered"}, status=status.HTTP_400_BAD_REQUEST)
        
        student = Student.objects.create(
            name=request.data.get('name', 'New Student'),
            email=email,
            password=request.data.get('password'),
            enrollment_no=request.data.get('enrollment_no'),
            year=request.data.get('year', 1),
            section=request.data.get('section', 'A'),
            college=request.data.get('college'),
            phone_number=request.data.get('phone_number'),
            permanent_address=request.data.get('permanent_address'),
            temporary_address=request.data.get('temporary_address'),
            parent_name=request.data.get('parent_name'),
            parent_phone=request.data.get('parent_phone'),
            attendance=0,
            midsem1=0,
            midsem2=0,
            internal=0,
            cgpa=0
        )
        serializer = self.get_serializer(student)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

class SubjectViewSet(viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer

class MarksViewSet(viewsets.ModelViewSet):
    queryset = Marks.objects.all()
    serializer_class = MarksSerializer

class TopicViewSet(viewsets.ModelViewSet):
    queryset = Topic.objects.all()
    serializer_class = TopicSerializer

class TopicMarksViewSet(viewsets.ModelViewSet):
    queryset = TopicMarks.objects.all()
    serializer_class = TopicMarksSerializer

@api_view(['POST'])
def add_topic_marks(request):
    serializer = TopicMarksSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def get_weak_topics(request, student_id):
    try:
        student = Student.objects.get(pk=student_id)
        topic_marks = TopicMarks.objects.filter(student=student)
        
        all_topics = []
        for tm in topic_marks:
            percentage = (tm.marks_obtained / tm.max_marks) * 100
            
            # Logic: < 50 "Weak", 50–70 "Average", >70 "Strong"
            status_text = "Strong"
            if percentage < 50:
                status_text = "Weak"
            elif percentage <= 70:
                status_text = "Average"
            
            suggestion = ""
            if status_text == "Weak":
                suggestion = "Practice assignments and previous year questions"
            
            all_topics.append({
                "subject": tm.topic.subject.name,
                "topic": tm.topic.name,
                "percentage": round(percentage, 2),
                "status": status_text,
                "suggestion": suggestion
            })
            
        return Response({"weak_topics": all_topics})
    except Student.DoesNotExist:
        return Response({"error": "Student not found"}, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def chat_bot(request):
    student_id = request.data.get('student_id')
    message = request.data.get('message', '').lower()
    
    if not student_id:
        return Response({"error": "student_id is required"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        student = Student.objects.get(pk=student_id)
        
        # 1. Gather performance context
        features = [[student.attendance, student.midsem1, student.midsem2, student.internal]]
        prediction = model.predict(features)[0]
        risk_level = "Low"
        if prediction < 50:
            risk_level = "High"
        elif prediction < 75:
            risk_level = "Medium"
            
        topic_marks = TopicMarks.objects.filter(student=student)
        weak_topics = [tm.topic.name for tm in topic_marks if (tm.marks_obtained / tm.max_marks) * 100 < 50]
        
        # 2. Rule-based Response Logic
        reply = "I'm your EduPulse assistant! You can ask me about your performance, what to study, or how to improve."

        if "performance" in message or "marks" in message:
            reply = f"Hi {student.name}, based on your internals, your predicted semester score is {round(prediction, 2)}%. Your current risk level is {risk_level}."
            if prediction < 40:
                reply += " Since your predicted marks are low, I strongly suggest focusing on basic revision and attending all tutorial sessions to strengthen your foundation."
        
        elif "study" in message or "topic" in message:
            if weak_topics:
                reply = f"Based on your recent scores, you should prioritize studying these topics: {', '.join(weak_topics)}. I've flagged these as weak areas where you can improve significantly."
            else:
                reply = "Great news! You don't have any 'Weak' topics currently. You might want to start reviewing for your upcoming end-sem exams or explore advanced modules."
                
        elif "improve" in message or "plan" in message:
            reply = "To improve your overall performance, I suggest a 3-step plan: 1. Maintain attendance above 80% (currently at " + str(student.attendance) + "%). 2. Complete at least 2 practice assignments for your weak subjects this week. 3. Re-visit previous year questions for DBMS and Data Structures."
            if student.attendance < 75:
                reply += " Your attendance is below the eligibility threshold, so making it to class is your top priority right now!"

        return Response({"reply": reply})

    except Student.DoesNotExist:
        return Response({"error": "Student not found"}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
