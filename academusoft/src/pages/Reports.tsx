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

interface User {
  id: number;
  name: string;
  role: string;
}

interface Subject {
  id: number;
  name: string;
  docenteId: number | null;
}

interface Schedule {
  id: number;
  subjectId: number;
  day: string;
  startTime: string;
  endTime: string;
}

const Reports: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  useEffect(() => {
    setUsers(JSON.parse(localStorage.getItem('users') || '[]'));
    setSubjects(JSON.parse(localStorage.getItem('subjects') || '[]'));
    setSchedules(JSON.parse(localStorage.getItem('schedules') || '[]'));
  }, []);

  return (
    <IonPage>
      <MainLayout title="Reportes académicos">

        {/* Reporte Docentes */}
        <IonList>
          <IonItem>
            <IonLabel><strong>Docentes y materias</strong></IonLabel>
          </IonItem>

          {users
            .filter(u => u.role === 'docente')
            .map(docente => (
              <IonItem key={docente.id}>
                <IonLabel>
                  <h2>{docente.name}</h2>
                  {subjects
                    .filter(s => s.docenteId === docente.id)
                    .map(s => (
                      <p key={s.id}>• {s.name}</p>
                    ))}
                </IonLabel>
              </IonItem>
            ))}
        </IonList>

        {/* Reporte Estudiantes */}
        <IonList>
          <IonItem>
            <IonLabel><strong>Estudiantes y horarios</strong></IonLabel>
          </IonItem>

          {users
            .filter(u => u.role === 'estudiante')
            .map(est => (
              <IonItem key={est.id}>
                <IonLabel>
                  <h2>{est.name}</h2>
                  {schedules.map(sc => {
                    const subject = subjects.find(s => s.id === sc.subjectId);
                    return (
                      <p key={sc.id}>
                        {subject?.name} | {sc.day} {sc.startTime}-{sc.endTime}
                      </p>
                    );
                  })}
                </IonLabel>
              </IonItem>
            ))}
        </IonList>

      </MainLayout>
    </IonPage>
  );
};

export default Reports;
