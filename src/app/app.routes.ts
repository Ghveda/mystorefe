import { Routes } from '@angular/router';
import { Categories } from './pages/admin/categories/categories';
import { Dashboard } from './pages/admin/dashboard/dashboard';
import { Details } from './pages/admin/details/details';
import { Budget } from './pages/admin/budget/budget';
import { Products as AdminProducts } from './pages/admin/products/products';
import { Company } from './pages/company/company';
import { Companies } from './pages/companies/companies';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Profile } from './pages/profile/profile';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'companies', component: Companies },
  { path: 'company/:companyId', component: Company },
  { path: 'profile/:userId', component: Profile },
  { path: 'products/:companyId', component: Products },
  {
    path: 'admin',
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'details', component: Details },
      { path: 'categories', component: Categories },
      { path: 'products', component: AdminProducts },
      { path: 'budget', component: Budget },
    ],
  },
  { path: '**', redirectTo: '' },
];
