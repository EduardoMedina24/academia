import {
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { getAuthUser } from '../utils/auth';
import { logout as doLogout } from '../services/auth.service';
interface Props {
    title: string;
    children: React.ReactNode;
}

const MainLayout: React.FC<Props> = ({ title, children }) => {
    const history = useHistory();
    const user = getAuthUser();


const logout = () => {
  doLogout();
  history.replace('/login');
};

    return (
        <>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>{title}</IonTitle>
                    <IonButtons slot="end">
                        {user?.role === 'admin' && (
                            <>
                            
                                <IonButton routerLink="/users">Usuarios</IonButton>
                                <IonButton routerLink="/subjects">Materias</IonButton>
                                <IonButton routerLink="/enrollments">Inscripciones</IonButton>
                                <IonButton routerLink="/schedules">Horarios</IonButton>
                            </>
                        )}

                        {user?.role === 'docente' && (
                            <>
                                <IonButton routerLink="/teacher">Mis Materias</IonButton>
                            </>
                        )}

                        {user?.role === 'estudiante' && (
                            <>
                                <IonButton routerLink="/student-schedule">
                                    Mi Horario
                                </IonButton>
                            </>
                        )}


                        <IonButton onClick={logout} color="danger">
                            Cerrar sesión
                        </IonButton>


                    </IonButtons>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                {children}
            </IonContent>

        </>


    );
};

export default MainLayout;