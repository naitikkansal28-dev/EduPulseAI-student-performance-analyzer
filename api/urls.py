from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import StudentViewSet, SubjectViewSet, MarksViewSet, TopicViewSet, TopicMarksViewSet, add_topic_marks, get_weak_topics, chat_bot

router = DefaultRouter()
router.register(r'students', StudentViewSet)
router.register(r'subjects', SubjectViewSet)
router.register(r'marks', MarksViewSet)
router.register(r'topics', TopicViewSet)
router.register(r'topic-marks', TopicMarksViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('add-topic-marks/', add_topic_marks, name='add-topic-marks'),
    path('weak-topics/<int:student_id>/', get_weak_topics, name='weak-topics'),
    path('dashboard/<int:pk>/', StudentViewSet.as_view({'get': 'dashboard'}), name='performance-dashboard-api'),
    path('chat/', chat_bot, name='chat_bot'),
]
