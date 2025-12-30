import {
  IonPage,
  IonButton,
  IonItem,
  IonLabel,
  IonInput,
  IonList,
  IonSelect,
  IonSelectOption
} from '@ionic/react';

import { useEffect, useState } from 'react';
import MainLayout from '../components/MainLayout';
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from '../services/users.service';

interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'docente' | 'estudiante';
}

const Users: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] =
    useState<'admin' | 'docente' | 'estudiante'>('estudiante');
  const [editingId, setEditingId] = useState<string | null>(null);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const saveUser = async () => {
    if (!name || !email) return;

    if (editingId) {
      await updateUser(editingId, { name, email, role });
      setEditingId(null);
    } else {
      await createUser({ name, email, role });
    }

    await loadUsers();
    setName('');
    setEmail('');
    setRole('estudiante');
  };

  const editUser = (user: User) => {
    setEditingId(user._id);
    setName(user.name);
    setEmail(user.email);
    setRole(user.role);
  };

  const removeUser = async (id: string) => {
    if (!window.confirm('¿Eliminar usuario?')) return;
    await deleteUser(id);
    await loadUsers();
  };

  return (
    <IonPage>
      <MainLayout title="Usuarios">
        <IonItem>
          <IonLabel position="stacked">Nombre</IonLabel>
          <IonInput value={name} onIonChange={e => setName(e.detail.value!)} />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Correo</IonLabel>
          <IonInput
            type="email"
            value={email}
            onIonChange={e => setEmail(e.detail.value!)}
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Rol</IonLabel>
          <IonSelect value={role} onIonChange={e => setRole(e.detail.value)}>
            <IonSelectOption value="admin">Administrador</IonSelectOption>
            <IonSelectOption value="docente">Docente</IonSelectOption>
            <IonSelectOption value="estudiante">Estudiante</IonSelectOption>
          </IonSelect>
        </IonItem>

        <IonButton expand="block" onClick={saveUser}>
          {editingId ? 'Actualizar usuario' : 'Agregar usuario'}
        </IonButton>

        <IonList className="ion-margin-top">
          {users.map(user => (
            <IonItem key={user._id}>
              <IonLabel>
                <h2>{user.name}</h2>
                <p>{user.email}</p>
                <p><strong>Rol:</strong> {user.role}</p>
              </IonLabel>

              <IonButton
                color="warning"
                slot="end"
                onClick={() => editUser(user)}
              >
                Editar
              </IonButton>

              <IonButton
                color="danger"
                slot="end"
                onClick={() => removeUser(user._id)}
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

export default Users;
