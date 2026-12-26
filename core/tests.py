from datetime import timedelta

from django.test import TestCase
from django.urls import reverse
from django.utils import timezone

from about.models import AchievementCategory, FacilityCategory
from departments.models import Department
from events.models import Event
from gallery.models import Album, Photo
from news.models import Notices


class PublicSitePresentationTests(TestCase):
    def test_public_pages_render_with_shared_styles(self):
        routes = [
            'home', 'contact', 'faculty_list', 'notice_list', 'dept_list',
            'album_list', 'event_list', 'about_introduction', 'mission',
            'prayer', 'history', 'motto', 'logo', 'achievement_list',
            'admission_form', 'facility_list',
        ]
        for route in routes:
            with self.subTest(route=route):
                response = self.client.get(reverse(route))
                self.assertContains(response, 'core/css/school.css')
                self.assertContains(response, 'core/css/interior.css')

    def test_homepage_keeps_dynamic_content_and_admission_links(self):
        notice = Notices.objects.create(title='Test exam notice', content='Test schedule.', category='Exam')
        event_date = timezone.localdate() + timedelta(days=2)
        event = Event.objects.create(title='Test school event', event_date=event_date, location='School campus')
        album = Album.objects.create(title='Test album', cover_image='albums/download.jpeg')
        Photo.objects.create(album=album, image='school_gallery/download.jpeg', caption='Test campus photograph')

        response = self.client.get(reverse('home'))
        self.assertContains(response, notice.title)
        self.assertContains(response, event.title)
        self.assertContains(response, event_date.strftime('%b %d, %Y'))
        self.assertContains(response, 'Test campus photograph')
        self.assertContains(response, f'href="{reverse("admission_form")}"')
        self.assertContains(response, 'tag-exam')

    def test_detail_pages_render_with_shared_styles(self):
        department = Department.objects.create(name='Test department', slug='test', description='Test description',
                                               hod_name='Test teacher', contact_email='test@example.com',
                                               cover_image='departments/kalinchowk.jpeg')
        album = Album.objects.create(title='Test album', cover_image='albums/download.jpeg')
        achievement = AchievementCategory.objects.create(title='Test category', cover_image='achievement_covers/badimalika.jpeg')
        facility = FacilityCategory.objects.create(title='Test facility', cover_image='facility_covers/download.jpeg')

        for route, args in [
            ('dept_detail', [department.slug]), ('album_detail', [album.pk]),
            ('achievement_detail', [achievement.pk]), ('facility_detail', [facility.pk]),
        ]:
            with self.subTest(route=route):
                response = self.client.get(reverse(route, args=args))
                self.assertContains(response, 'core/css/school.css')
                self.assertContains(response, 'core/css/interior.css')
