import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { ForgotPasswordComponent } from './forgot-password/forgot-password';
import { ResetPasswordComponent } from './reset-password/reset-password';
import { TermsPrivacyComponent } from './terms-privacy/terms-privacy';
import { LayoutComponent } from './layout/layout';
import { HomeComponent } from './home/home';
import { CoachingComponent } from './coaching/coaching';
import { AssetsComponent } from './assets/assets';
import { RecommendationsComponent } from './recommendations/recommendations';
import { ProfileComponent } from './profile/profile';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: 'terms-privacy', component: TermsPrivacyComponent },
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'coaching', component: CoachingComponent },
      { path: 'assets', component: AssetsComponent },
      { path: 'recommendations', component: RecommendationsComponent },
      { path: 'profile', component: ProfileComponent }
    ]
  }
];
