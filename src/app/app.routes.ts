import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { FeedbackEmailComponent } from './feedback-email/feedback-email.component';
import { WhatsappServicesComponent } from './whatsapp-services/whatsapp-services.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'feedback-email', component: FeedbackEmailComponent },
  { path: 'whatsapp-services', component: WhatsappServicesComponent },
  { path: '**', redirectTo: '' }
];