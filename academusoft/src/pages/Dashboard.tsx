import {
    IonPage,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonGrid,
    IonRow,
    IonCol
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getDashboardStats } from '../services/dashboard.service';
import { getAuthUser } from '../utils/auth';
import MainLayout from '../components/MainLayout';

const Dashboard: React.FC = () => {
    const history = useHistory();

    const [stats, setStats] = useState<any>(null);
    const user = getAuthUser();

    useEffect(() => {
        const loadStats = async () => {
            try {
                const data = await getDashboardStats(user.token);
                setStats(data);
            } catch (error) {
                console.error('Error cargando estadísticas', error);
            }
        };

        loadStats();
    }, []);

    return (
        <IonPage>
            <MainLayout title="Panel Principal">

                {/* 🔹 MÉTRICAS */}
                {stats && (
                    <IonGrid>
                        <IonRow>
                            <IonCol size="6">
                                <IonCard>
                                    <IonCardHeader>
                                        <IonCardTitle>Total Usuarios</IonCardTitle>
                                    </IonCardHeader>
                                    <IonCardContent>
                                        {stats.totalUsers}
                                    </IonCardContent>
                                </IonCard>
                            </IonCol>

                            <IonCol size="6">
                                <IonCard>
                                    <IonCardHeader>
                                        <IonCardTitle>Total Materias</IonCardTitle>
                                    </IonCardHeader>
                                    <IonCardContent>
                                        {stats.totalSubjects}
                                    </IonCardContent>
                                </IonCard>
                            </IonCol>
                        </IonRow>
                    </IonGrid>
                )}

                {/* 🔹 NAVEGACIÓN */}
                <IonGrid>
                    <IonRow>
                        <IonCol size="12" sizeMd="6">
                            <IonCard button onClick={() => history.push('/users')}>
                                <IonCardHeader>
                                    <IonCardTitle>Usuarios</IonCardTitle>
                                </IonCardHeader>
                                <IonCardContent>
                                    Gestión de usuarios del sistema
                                </IonCardContent>
                            </IonCard>
                        </IonCol>

                        <IonCol size="12" sizeMd="6">
                            <IonCard button onClick={() => history.push('/subjects')}>
                                <IonCardHeader>
                                    <IonCardTitle>Materias</IonCardTitle>
                                </IonCardHeader>
                                <IonCardContent>
                                    Administración de asignaturas
                                </IonCardContent>
                            </IonCard>
                        </IonCol>

                        <IonCol size="12" sizeMd="6">
                            <IonCard button onClick={() => history.push('/schedules')}>
                                <IonCardHeader>
                                    <IonCardTitle>Horarios</IonCardTitle>
                                </IonCardHeader>
                                <IonCardContent>
                                    Organización de horarios académicos
                                </IonCardContent>
                            </IonCard>
                        </IonCol>

                        <IonCol size="12" sizeMd="6">
                            <IonCard>
                                <IonCardHeader>
                                    <IonCardTitle>Agenda</IonCardTitle>
                                </IonCardHeader>
                                <IonCardContent>
                                    Seguimiento de actividades y fechas
                                </IonCardContent>
                            </IonCard>
                        </IonCol>
                    </IonRow>
                </IonGrid>

            </MainLayout>
        </IonPage>
    );
};

export default Dashboard;
