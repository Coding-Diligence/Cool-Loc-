import Router from './Router';
import Home from './controllers/Home';
import Login from './controllers/Login';

import './styles.css';
import Register from './controllers/Register';
import Dashboard from './controllers/Dashboard';
import Calendar from './controllers/Calendar';
import Expenses from './controllers/Expenses';
import Profile from './controllers/Profile';
import Logout from './controllers/Logout';
import AddExpense from './controllers/AddExpense';
import JoinCreateColo from './controllers/JoinCreateColo';
import Members from './controllers/Members';
import EditTask from './controllers/EditTask';
import Tasks from './controllers/Tasks';
import TermsOfService from './controllers/TermsOfService';
import BackOffice from './controllers/admin/BackOffice';

const routes = [
  {
    url: '/',
    controller: Home,
    private: false
  },
  {
    url: '/login',
    controller: Login,
    private: false
  },
  {
    url: '/register',
    controller: Register,
    private: false
  },
  {
    url: '/dashboard',
    controller: Dashboard,
    private: true
  },
  {
    url: '/calendar',
    controller: Calendar,
    private: true
  },
  {
    url: '/expenses',
    controller: Expenses,
    private: true
  },
  {
    url: '/tasks',
    controller: Tasks,
    private: true
  },
  {
    url: '/profile',
    controller: Profile,
    private: true
  },
  {
    url: '/add-expense',
    controller: AddExpense,
    private: true
  },
  {
    url: '/logout',
    controller: Logout,
    private: true
  },
  {
    url: '/join-create-colo',
    controller: JoinCreateColo,
    private: true
  },
  {
    url: '/members',
    controller: Members,
    private: true
  },
  {
    url: '/edit-task',
    controller: EditTask,
    private: true
  },
  {
    url: '/terms-of-service',
    controller: TermsOfService,
    private: false
  },
  {
    url: '/backoffice',
    controller: BackOffice,
    private: true
  }
];

new Router(routes);
