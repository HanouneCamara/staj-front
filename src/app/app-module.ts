import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { JwtInterceptor } from './interceptors/jwt-interceptor';
import { HomeComponent } from './home/home';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { OfferDetailComponent } from './offer-detail/offer-detail';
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

@NgModule({
  declarations: [
    App,
    HomeComponent,
    LoginComponent,
    SignupComponent,
    OfferDetailComponent,
    StudentProfileComponent,
    CompanyProfileComponent,
    EditProfileComponent,
    PostOfferComponent,
    MyOffersComponent,
    EditOfferComponent,
    StudentCandidaturesComponent,
    ManageCandidatesComponent,
    RecommendationsComponent,
    ResetPasswordComponent,
    ForgotPasswordComponent,
    AdminDashboardComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule, HttpClientModule, RouterModule],
  exports: [RouterModule],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }],
  bootstrap: [App],
})
export class AppModule {}
