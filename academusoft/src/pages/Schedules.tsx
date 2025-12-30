import {
    IonPage,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonInput,
    IonButton,
    IonList,
} from "@ionic/react";

import { useEffect, useState } from "react";
import MainLayout from "../components/MainLayout";

interface User {
    id: number;
    name: string;
    role: "admin" | "docente" | "estudiante";
}

interface Subject {
    id: number;
    name: string;
    teacherId: number;
}

interface Schedule {
    id: number;
    subjectId: number;
    teacherId: number;
    day: string;
    startTime: string;
    endTime: string;
}

const Schedules: React.FC = () => {
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [teachers, setTeachers] = useState<User[]>([]);
    const [schedules, setSchedules] = useState<Schedule[]>([]);

    const [subjectId, setSubjectId] = useState<number | null>(null);
    const [teacherId, setTeacherId] = useState<number | null>(null);
    const [day, setDay] = useState("");
    const [startTime, setStartTime] = useState("");
    const [loaded, setLoaded] = useState(false);
    const [endTime, setEndTime] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);

    // Cargar materias
    useEffect(() => {
        const saved = localStorage.getItem("subjects");
        if (saved) {
            setSubjects(JSON.parse(saved));
        }
    }, []);

    // Cargar docentes
    useEffect(() => {
        const users = localStorage.getItem("users");
        if (users) {
            const parsed: User[] = JSON.parse(users);
            setTeachers(parsed.filter((u) => u.role === "docente"));
        }
    }, []);

    // Cargar horarios
    useEffect(() => {
        const saved = localStorage.getItem("schedules");
        if (saved) {
            setSchedules(JSON.parse(saved));
        }
        setLoaded(true);
    }, []);

    // Guardar horarios
    useEffect(() => {
        if (loaded) {
            localStorage.setItem("schedules", JSON.stringify(schedules));
        }
    }, [schedules, loaded]);

    const addSchedule = () => {
        if (!subjectId || !teacherId || !day || !startTime || !endTime) {
            alert("Complete todos los campos");
            return;
        }

        if (editingId) {
            setSchedules(
                schedules.map((s) =>
                    s.id === editingId
                        ? { ...s, subjectId, teacherId, day, startTime, endTime }
                        : s
                )
            );
            setEditingId(null);
        } else {
            const newSchedule: Schedule = {
                id: Date.now(),
                subjectId,
                teacherId,
                day,
                startTime,
                endTime,
            };
            setSchedules([...schedules, newSchedule]);
        }

        setSubjectId(null);
        setTeacherId(null);
        setDay("");
        setStartTime("");
        setEndTime("");
    };
    const deleteSchedule = (id: number) => {
        setSchedules(schedules.filter(s => s.id !== id));
    };

    const editSchedule = (schedule: Schedule) => {
        setEditingId(schedule.id);
        setSubjectId(schedule.subjectId);
        setTeacherId(schedule.teacherId);
        setDay(schedule.day);
        setStartTime(schedule.startTime);
        setEndTime(schedule.endTime);
    };


    const getSubjectName = (id: number) =>
        subjects.find((s) => s.id === id)?.name || "";

    const getTeacherName = (id: number) =>
        teachers.find((t) => t.id === id)?.name || "";

    return (
        <IonPage>
            <MainLayout title="Horarios">
                <IonItem>
                    <IonLabel position="stacked">Materia</IonLabel>
                    <IonSelect
                        value={subjectId}
                        onIonChange={(e) => setSubjectId(e.detail.value)}
                    >
                        {subjects.map((s) => (
                            <IonSelectOption key={s.id} value={s.id}>
                                {s.name}
                            </IonSelectOption>
                        ))}
                    </IonSelect>
                </IonItem>

                <IonItem>
                    <IonLabel position="stacked">Docente</IonLabel>
                    <IonSelect
                        value={teacherId}
                        onIonChange={(e) => setTeacherId(e.detail.value)}
                    >
                        {teachers.map((t) => (
                            <IonSelectOption key={t.id} value={t.id}>
                                {t.name}
                            </IonSelectOption>
                        ))}
                    </IonSelect>
                </IonItem>

                <IonItem>
                    <IonLabel position="stacked">Día</IonLabel>
                    <IonSelect value={day} onIonChange={(e) => setDay(e.detail.value)}>
                        <IonSelectOption value="Lunes">Lunes</IonSelectOption>
                        <IonSelectOption value="Martes">Martes</IonSelectOption>
                        <IonSelectOption value="Miércoles">Miércoles</IonSelectOption>
                        <IonSelectOption value="Jueves">Jueves</IonSelectOption>
                        <IonSelectOption value="Viernes">Viernes</IonSelectOption>
                        <IonSelectOption value="Sábado">Sábado</IonSelectOption>
                    </IonSelect>
                </IonItem>

                <IonItem>
                    <IonLabel position="stacked">Hora inicio</IonLabel>
                    <IonInput
                        type="time"
                        value={startTime}
                        onIonChange={(e) => setStartTime(e.detail.value!)}
                    />
                </IonItem>

                <IonItem>
                    <IonLabel position="stacked">Hora fin</IonLabel>
                    <IonInput
                        type="time"
                        value={endTime}
                        onIonChange={(e) => setEndTime(e.detail.value!)}
                    />
                </IonItem>

                <IonButton
                    expand="block"
                    className="ion-margin-top"
                    onClick={addSchedule}
                >
                    {editingId ? 'Actualizar horario' : 'Agregar horario'}

                </IonButton>

                <IonList className="ion-margin-top">
                    {schedules.map((s) => (
                        <IonItem key={s.id}>
                            <IonLabel>
                                <h2>{getSubjectName(s.subjectId)}</h2>
                                <p>{getTeacherName(s.teacherId)}</p>
                                <p>
                                    {s.day} | {s.startTime} - {s.endTime}
                                </p>
                            </IonLabel>
                            <IonButton
                                slot="end"
                                color="warning"
                                onClick={() => editSchedule(s)}
                            >
                                Editar
                            </IonButton>

                            <IonButton
                                slot="end"
                                color="danger"
                                onClick={() => deleteSchedule(s.id)}
                            >
                                Eliminar
                            </IonButton>

                        </IonItem>
                    ))}
                </IonList>
            </MainLayout>
        </IonPage>
    );
};

export default Schedules;
