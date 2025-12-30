import {
    IonPage,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonList
} from '@ionic/react';

import { useEffect, useState } from 'react';
import MainLayout from '../components/MainLayout';
import { getAuthUser } from '../utils/auth';

interface User {
  id: string;
  name: string;
  role: 'admin' | 'docente' | 'estudiante';
}

interface Enrollment {
  id: string;
  studentId: string;
  subjectId: string;
}

interface Schedule {
  id: string;
  subjectId: string;
  day: string;
  startTime: string;
  endTime: string;
}

interface Subject {
  id: string;
  name: string;
}


const StudentSchedule: React.FC = () => {
  const authUser = getAuthUser();

  const [students, setStudents] = useState<User[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  const [studentId, setStudentId] = useState<string | null>(
    authUser?.role === 'estudiante' ? authUser.id : null
  );


    


    // Cargar estudiantes
    useEffect(() => {
        const users = localStorage.getItem('users');
        if (users) {
            const parsed: User[] = JSON.parse(users);
            setStudents(parsed.filter(u => u.role === 'estudiante'));
        }
    }, []);

    // Cargar materias
    useEffect(() => {
        const saved = localStorage.getItem('subjects');
        if (saved) setSubjects(JSON.parse(saved));
    }, []);

    // Cargar inscripciones
    useEffect(() => {
        const saved = localStorage.getItem('enrollments');
        if (saved) setEnrollments(JSON.parse(saved));
    }, []);

    // Cargar horarios
    useEffect(() => {
        const saved = localStorage.getItem('schedules');
        if (saved) setSchedules(JSON.parse(saved));
    }, []);

    const studentSchedules = () => {
        if (!studentId) return [];

        const subjectIds = enrollments
            .filter(e => e.studentId === studentId)
            .map(e => e.subjectId);

        return schedules.filter(s => subjectIds.includes(s.subjectId));
    };

  const getSubjectName = (id: string) =>
    subjects.find(s => s.id === id)?.name || '';

    return (
        <IonPage>
            <MainLayout title="Horario del Estudiante">
{authUser?.role === 'admin' && (
  <IonItem>
    <IonLabel position="stacked">Estudiante</IonLabel>
    <IonSelect value={studentId} onIonChange={e => setStudentId(e.detail.value)}>
      {students.map(s => (
        <IonSelectOption key={s.id} value={s.id}>
          {s.name}
        </IonSelectOption>
      ))}
    </IonSelect>
  </IonItem>
)}


                <IonList className="ion-margin-top">
                    {!studentId && (
                        <IonItem>
                            <IonLabel>Seleccione un estudiante</IonLabel>
                        </IonItem>
                    )}

                    {studentId && studentSchedules().length === 0 && (
                        <IonItem>
                            <IonLabel>El estudiante no tiene horarios asignados</IonLabel>
                        </IonItem>
                    )}

                    {studentSchedules().map(s => (
                        <IonItem key={s.id}>
                            <IonLabel>
                                <h2>{getSubjectName(s.subjectId)}</h2>
                                <p>{s.day}</p>
                                <p>{s.startTime} - {s.endTime}</p>
                            </IonLabel>
                        </IonItem>
                    ))}
                </IonList>
            </MainLayout>
        </IonPage>
    );
};

export default StudentSchedule;
