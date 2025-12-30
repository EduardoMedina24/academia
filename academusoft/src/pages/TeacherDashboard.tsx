import {
    IonPage,
    IonList,
    IonItem,
    IonLabel,
    IonHeader,
    IonToolbar,
    IonTitle
} from '@ionic/react';
import { useEffect, useState } from 'react';
import MainLayout from '../components/MainLayout';
import { getAuthUser } from '../utils/auth';

interface Subject {
    id: number;
    name: string;
    docenteId: number;
}

interface Schedule {
    id: number;
    subjectId: number;
    day: string;
    startTime: string;
    endTime: string;
}

const TeacherDashboard: React.FC = () => {
    const authUser = getAuthUser();
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [schedules, setSchedules] = useState<Schedule[]>([]);

    useEffect(() => {
        const allSubjects = JSON.parse(localStorage.getItem('subjects') || '[]');
        const allSchedules = JSON.parse(localStorage.getItem('schedules') || '[]');

        setSubjects(allSubjects.filter((s: Subject) => s.docenteId === authUser.id));
        setSchedules(allSchedules);
    }, [authUser.id]);

    return (
        <IonPage>
            <MainLayout title="Mis materias">
                <IonList>
                    {subjects.map(subject => (
                        <IonItem key={subject.id}>
                            <IonLabel>
                                <h2>{subject.name}</h2>

                                {schedules
                                    .filter(sc => sc.subjectId === subject.id)
                                    .map(sc => (
                                        <p key={sc.id}>
                                            {sc.day} | {sc.startTime} - {sc.endTime}
                                        </p>
                                    ))}
                            </IonLabel>
                        </IonItem>
                    ))}
                </IonList>
            </MainLayout>
        </IonPage>
    );
};

export default TeacherDashboard;
