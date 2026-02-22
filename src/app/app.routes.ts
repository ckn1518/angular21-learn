import { Routes } from '@angular/router';
import { OperatorsComponent } from './operators/operators';
import { UserComponent } from './components/user/user.component';
import { Login } from './components/login/login';
import { BasicSignal } from './components/basic-signal/basic-signal';
import { LinkedSignal } from './components/linked-signal/linked-signal';
import { SignalForm } from './components/signal-form/signal-form';

export const routes: Routes = [
  // {
  //   path: '', redirectTo: 'login', pathMatch: 'full',
  //   component: UserComponent
  // },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'user',
    component: UserComponent
  },
  {
    path: 'operators',
    component: OperatorsComponent
  },
  {
    path: 'signal',
    component: BasicSignal
  },
  {
    path: 'linkedSignals',
    component: LinkedSignal
  },
  {
    path: 'signalForm',
    component: SignalForm
  }
  // {
  //   path: 'webSockets',
  //   loadComponent: () => import('./components/websocket-demo/websocket-demo.component').then(m => m.WebSocketDemoComponent)
  // }
];
