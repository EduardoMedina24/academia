import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Users from './pages/Users';
import Schedules from './pages/Schedules';
import StudentSchedule from './pages/StudentSchedule';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Subjects from './pages/Subjects';
import Enrollments from './pages/Enrollments';


/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import Reports from './pages/Reports';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import SubjectDetail from './pages/SubjectDetail';
import TeacherDashboard from './pages/TeacherDashboard';
import ChangePassword from './pages/ChangePassword';
/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();
const PrivateRoute = ({ component: Component, roles, ...rest }: any) => {
  const auth = localStorage.getItem('auth');

  return (
    <Route
      {...rest}
      render={props => {
        if (!auth) return <Redirect to="/login" />;

        const user = JSON.parse(auth);
        if (roles && !roles.includes(user.role)) {
          return <Redirect to="/dashboard" />;
        }

        return <Component {...props} />;
      }}
    />
  );
};

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
<IonRouterOutlet>

  <Route exact path="/change-password">
  <ChangePassword />
</Route>

  <Route exact path="/">
    <Redirect to="/login" />
  </Route>
<PrivateRoute
  path="/reports"
  component={Reports}
  roles={['admin']}
/>

  <Route exact path="/login">
    <Login />
  </Route>

 <PrivateRoute
  path="/dashboard"
  component={Dashboard}
  roles={['admin']}
/>


  <PrivateRoute exact path="/users" component={Users} roles={['admin']} />

  <PrivateRoute
    exact
    path="/subjects"
    component={Subjects}
    roles={['admin', 'docente']}
  />
  <PrivateRoute
  path="/teacher"
  component={TeacherDashboard}
  roles={['docente']}
/>


  <PrivateRoute
    exact
    path="/enrollments"
    component={Enrollments}
    roles={['admin']}
  />

  <PrivateRoute
    exact
    path="/schedules"
    component={Schedules}
    roles={['admin']}
  />

<PrivateRoute
  path="/student-schedule"
  component={StudentSchedule}
  roles={['admin', 'estudiante']}
/>


  <Route path="/subjects/:id" component={SubjectDetail} exact />

</IonRouterOutlet>


    </IonReactRouter>
  </IonApp>
);

export default App;
