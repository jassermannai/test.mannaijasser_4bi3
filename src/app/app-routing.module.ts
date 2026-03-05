import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AteliermannaijasserListComponent } from './ateliermannaijasser-list/ateliermannaijasser-list.component';
import { AteliermannaijasserAddComponent } from './ateliermannaijasser-add/ateliermannaijasser-add.component';
import { AteliermannaijasserEditComponent } from './ateliermannaijasser-edit/ateliermannaijasser-edit.component';
import { AteliermannaijasserDetailsComponent } from './ateliermannaijasser-details/ateliermannaijasser-details.component';

const routes: Routes = [
  { path: 'list', component: AteliermannaijasserListComponent },
  { path: 'add', component: AteliermannaijasserAddComponent },
  { path: 'edit/:id', component: AteliermannaijasserEditComponent },
  { path: 'details/:id', component: AteliermannaijasserDetailsComponent },
  { path: '', redirectTo: '/list', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
