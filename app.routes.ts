import { Routes } from '@angular/router';
import { AuthlayoutComponent } from './layouts/auth-layout/authlayout/authlayout.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { MainlayoutComponent } from './layouts/main-layout/mainlayout/mainlayout.component';
import { DashbaordComponent } from './pages/dashbaord/dashbaord.component';
import { DonorListComponent } from './pages/donor-list/donor-list.component';
import { AddDonorsComponent } from './pages/add-donors/add-donors.component';
import { DonorsComponent } from './pages/donors/donors.component';
import { BloodStockComponent } from './pages/blood-stock/blood-stock.component';
import { RequestListComponent } from './pages/request/request-list/request-list.component';
import { ReportComponent } from './pages/report/report/report.component';
import { UserListComponent } from './pages/user/user-list/user-list.component';

export const routes: Routes = [
     /* ================= AUTH ROUTES ================= */
  {
    path: 'auth',
    component: AuthlayoutComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: '', redirectTo: 'login', pathMatch: 'full' }
    ]
  },

  /* ================= MAIN APP ROUTES ================= */
  {
    path: '',
    component: MainlayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      // dashboard
      { path: 'dashboard', component: DashbaordComponent },

      // donors
      { path: 'donors', component: DonorsComponent },
      { path: 'donors/add', component: AddDonorsComponent },
      { path: 'donors/:id', component: DonorListComponent },

      // blood stock
      { path: 'blood-stock', component: BloodStockComponent },

      // hospital requests
      { path: 'requests', component: RequestListComponent },

      // reports
      { path: 'reports', component: ReportComponent },

      // users (admin only – later guard)
      { path: 'users', component: UserListComponent }
    ]
  },

  /* ================= FALLBACK ================= */
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
