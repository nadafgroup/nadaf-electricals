import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-feedback-email',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './feedback-email.component.html',
  styleUrl: './feedback-email.component.scss'
})
export class FeedbackEmailComponent {
  feedbackData = {
    name: '',
    phone: '',
    email: '',
    location: '',
    rating: 0,
    service: '',
    message: '',
    consent: false
  };

  isSending: boolean = false;
  isSuccess: boolean = false;
  errorMessage: string = '';

  async sendEmail(): Promise<void> {
    if (this.isSending) return;

    if (!this.feedbackData.name || !this.feedbackData.phone || !this.feedbackData.message) {
      this.errorMessage = '⚠️ कृपया सर्व आवश्यक फील्ड भरा.';
      return;
    }

    if (this.feedbackData.rating === 0) {
      this.errorMessage = '⚠️ कृपया रेटिंग द्या.';
      return;
    }

    this.isSending = true;
    this.errorMessage = '';

    try {
      const subject = `ग्राहक प्रतिक्रिया - ${this.feedbackData.name}`;
      const body = this.buildEmailBody();

      const mailtoLink = `mailto:nadafgroup.in@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(mailtoLink, '_blank');

      this.isSuccess = true;

      setTimeout(() => {
        this.resetForm();
      }, 5000);

    } catch (error: any) {
      this.errorMessage = '⚠️ ईमेल पाठवताना त्रुटी आली.';
    } finally {
      this.isSending = false;
    }
  }

  buildEmailBody(): string {
    return `
📋 **ग्राहक प्रतिक्रिया**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 नाव: ${this.feedbackData.name}
📱 मोबाईल: ${this.feedbackData.phone}
📧 ईमेल: ${this.feedbackData.email || 'नाही'}
📍 शहर/गाव: ${this.feedbackData.location || 'नाही'}
⭐ रेटिंग: ${this.feedbackData.rating} स्टार
🔧 सेवा: ${this.feedbackData.service || 'नाही'}
✅ सहमत: ${this.feedbackData.consent ? 'होय' : 'नाही'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 संदेश:
${this.feedbackData.message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

सादर,
${this.feedbackData.name}
📅 ${new Date().toLocaleDateString('mr-IN')}
    `.trim();
  }

  resetForm(): void {
    this.feedbackData = {
      name: '',
      phone: '',
      email: '',
      location: '',
      rating: 0,
      service: '',
      message: '',
      consent: false
    };
    this.isSuccess = false;
    this.errorMessage = '';
  }
}