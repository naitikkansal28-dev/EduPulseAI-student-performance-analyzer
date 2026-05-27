from rest_framework import serializers
from .models import Student, Subject, Marks, Topic, TopicMarks

class MarksSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source='subject.name', read_only=True)
    class Meta:
        model = Marks
        fields = ['id', 'subject', 'subject_name', 'marks_obtained']

class StudentSerializer(serializers.ModelSerializer):
    marks = MarksSerializer(many=True, read_only=True)
    class Meta:
        model = Student
        fields = ['id', 'name', 'email', 'enrollment_no', 'year', 'section', 'college', 'phone_number', 'permanent_address', 'temporary_address', 'parent_name', 'parent_phone', 'attendance', 'midsem1', 'midsem2', 'internal', 'cgpa', 'marks']

class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = '__all__'

class TopicSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source='subject.name', read_only=True)
    class Meta:
        model = Topic
        fields = ['id', 'subject', 'subject_name', 'name']

class TopicMarksSerializer(serializers.ModelSerializer):
    topic_name = serializers.CharField(source='topic.name', read_only=True)
    subject_name = serializers.CharField(source='topic.subject.name', read_only=True)
    class Meta:
        model = TopicMarks
        fields = ['id', 'student', 'topic', 'topic_name', 'subject_name', 'marks_obtained', 'max_marks']
