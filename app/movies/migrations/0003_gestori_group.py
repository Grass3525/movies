from django.db import migrations


def create_group(apps, schema_editor):
    Group = apps.get_model('auth', 'Group')
    Group.objects.get_or_create(name='Gestori')


def delete_group(apps, schema_editor):
    apps.get_model('auth', 'Group').objects.filter(name='Gestori').delete()


class Migration(migrations.Migration):

    dependencies = [
        ('movies', '0002_streamingchannel_movie_owner_movie_channels'),
        ('auth', '0001_initial'),
    ]

    operations = [
        migrations.RunPython(create_group, delete_group),
    ]
