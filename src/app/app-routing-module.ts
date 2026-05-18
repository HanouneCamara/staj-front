import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login'; // Import ici aussi
import { SignupComponent } from './signup/signup';
import { HomeComponent } from './home/home'; // Assurez-vous d'avoir un composant HomeComponent
import { OfferDetailComponent } from './offer-detail/offer-detail'; // Import du composant de détail d'offre
import { StudentProfileComponent } from './student-profile/student-profile';
import { CompanyProfileComponent } from './company-profile/company-profile';
import { EditProfileComponent } from './edit-profile/edit-profile';
import { PostOfferComponent } from './post-offer/post-offer';
import { MyOffersComponent } from './my-offers/my-offers';
import { EditOfferComponent } from './edit-offer/edit-offer';
import { StudentCandidaturesComponent } from './student-candidatures/student-candidatures';
import { ManageCandidatesComponent } from './manage-candidates/manage-candidates';
import { RecommendationsComponent } from './recommendation/recommendation';
import { ForgotPasswordComponent } from './forgot-password/forgot-password';
import { ResetPasswordComponent } from './reset-password/reset-password';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard';

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'offer/:id', component: OfferDetailComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' }, // Redirection auto vers le home
  { path: 'student-profile', component: StudentProfileComponent },
  { path: 'company-profile', component: CompanyProfileComponent },
  { path: 'edit-profile', component: EditProfileComponent },
  { path: 'post-offer', component: PostOfferComponent },
  { path: 'my-offers', component: MyOffersComponent },
  { path: 'edit-offer/:id', component: EditOfferComponent },
  { path: 'student-candidatures', component: StudentCandidaturesComponent },
  {path: 'manage-candidates/:id', component: ManageCandidatesComponent},
  { path: 'received-applications', component: ManageCandidatesComponent },
  { path: 'recommendation', component: RecommendationsComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }