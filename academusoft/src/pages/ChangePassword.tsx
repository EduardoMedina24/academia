import {
  IonPage,
  IonContent,
  IonItem,
  IonInput,
  IonLabel,
  IonButton,
  IonHeader,
  IonToolbar,
  IonTitle
} from '@ionic/react';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import api from '../services/api';
import { getAuthUser } from '../services/auth.service';

const ChangePassword: React.FC = () => {
  const history = useHistory();
  const auth = getAuthUser();

  const [password, setPassword] = useState('');

  const handleChangePassword = async () => {
    if (!password) {
      alert('Ingrese una contraseña');
      return;
    }

    await api.post(
      '/auth/change-password',
      { password },
      {
        headers: {
          Authorization: `Bearer ${auth.token}`
        }
      }
    );

    // una vez cambiada la contraseña, lo mandamos al dashboard
    history.push('/dashboard');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Cambiar contraseña</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Nueva contraseña</IonLabel>
          <IonInput
            type="password"
            value={password}
            onIonChange={e => setPassword(e.detail.value!)}
          />
        </IonItem>

        <IonButton expand="block" className="ion-margin-top" onClick={handleChangePassword}>
          Guardar contraseña
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default ChangePassword;
