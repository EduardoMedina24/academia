import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { login } from '../services/auth.service';
import {
    IonButton,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonLabel,
    IonPage,
    IonTitle,
    IonToolbar
} from '@ionic/react';

const Login: React.FC = () => {
    const history = useHistory();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');



const handleLogin = async () => {
  try {
    const user = await login(email, password);

    // 🔥 ESTO ES OBLIGATORIO PARA TODOS LOS ROLES
    localStorage.setItem('auth', JSON.stringify(user));

    if (user.mustChangePassword) {
      history.push('/change-password');
      return;
    }

    if (user.role === 'admin') {
      history.push('/dashboard');
    } else if (user.role === 'docente') {
      history.push('/teacher');
    } else if (user.role === 'estudiante') {
      history.push('/student-schedule');
    } else {
      history.push('/login');
    }
  } catch {
    alert('Credenciales inválidas');
  }
};


    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Iniciar Sesión</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                <IonItem>
                    <IonLabel position="stacked">Correo</IonLabel>
                    <IonInput
                        type="email"
                        placeholder="correo@ejemplo.com"
                        value={email}
                        onIonChange={(e) => setEmail(e.detail.value!)}
                    />

                </IonItem>

                <IonItem>
                    <IonLabel position="stacked">Contraseña</IonLabel>
                    <IonInput
                        type="password"
                        placeholder="********"
                        value={password}
                        onIonChange={(e) => setPassword(e.detail.value!)}
                    />

                </IonItem>

                <IonButton
                    expand="block"
                    className="ion-margin-top"
                    onClick={handleLogin}
                >
                    Entrar
                </IonButton>

            </IonContent>
        </IonPage>
    );

};

export default Login;
