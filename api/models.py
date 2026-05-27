from django.db import models

class Student(models.Model):
    name = models.CharField(max_length=100)
    attendance = models.FloatField()  # Percentage
    midsem1 = models.FloatField()
    midsem2 = models.FloatField()
    internal = models.FloatField()
    cgpa = models.FloatField()
    email = models.EmailField(unique=True, null=True, blank=True)
    password = models.CharField(max_length=128, null=True, blank=True)
    enrollment_no = models.CharField(max_length=50, unique=True, null=True, blank=True)
    year = models.IntegerField(default=1)
    section = models.CharField(max_length=10, default='A')
    college = models.CharField(max_length=200, null=True, blank=True)
    phone_number = models.CharField(max_length=15, null=True, blank=True)
    permanent_address = models.TextField(null=True, blank=True)
    temporary_address = models.TextField(null=True, blank=True)
    parent_name = models.CharField(max_length=100, null=True, blank=True)
    parent_phone = models.CharField(max_length=15, null=True, blank=True)

    def __str__(self):
        return self.name

class Subject(models.Model):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=20, unique=True)

    def __str__(self):
        return self.name

class Marks(models.Model):
    student = models.ForeignKey(Student, related_name='marks', on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    marks_obtained = models.FloatField()

    def __str__(self):
        return f"{self.student.name} - {self.subject.name}: {self.marks_obtained}"

class Topic(models.Model):
    subject = models.ForeignKey(Subject, related_name='topics', on_delete=models.CASCADE)
    name = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.subject.name} - {self.name}"

class TopicMarks(models.Model):
    student = models.ForeignKey(Student, related_name='topic_marks', on_delete=models.CASCADE)
    topic = models.ForeignKey(Topic, on_delete=models.CASCADE)
    marks_obtained = models.FloatField()
    max_marks = models.FloatField()

    def __str__(self):
        return f"{self.student.name} - {self.topic.name}: {self.marks_obtained}/{self.max_marks}"
