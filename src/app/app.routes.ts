import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { FeedbackEmailComponent } from './feedback-email/feedback-email.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'feedback-email', component: FeedbackEmailComponent },
  { path: '**', redirectTo: '' }
];