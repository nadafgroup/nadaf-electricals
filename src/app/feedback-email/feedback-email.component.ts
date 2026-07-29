import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import emailjs from '@emailjs/browser';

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

  // ✅ YOUR EMAILJS CREDENTIALS
  private readonly EMAILJS_PUBLIC_KEY = '8ArkQ8zQwZvvvu5a1';
  private readonly EMAILJS_SERVICE_ID = 'service_7ekl9sw';
  private readonly ADMIN_TEMPLATE_ID = 'template_7ivshlm';
  private readonly AUTO_REPLY_TEMPLATE_ID = 'template_2xm8pss';

  constructor() {
    emailjs.init(this.EMAILJS_PUBLIC_KEY);
    console.log('✅ EmailJS initialized!');
    console.log('Service ID:', this.EMAILJS_SERVICE_ID);
    console.log('Admin Template:', this.ADMIN_TEMPLATE_ID);
    console.log('Auto-Reply Template:', this.AUTO_REPLY_TEMPLATE_ID);
  }

  async sendEmail(): Promise<void> {
    if (this.isSending) return;

    // Validation
    if (!this.feedbackData.name || !this.feedbackData.phone || !this.feedbackData.message) {
      this.errorMessage = '⚠️ कृपया सर्व आवश्यक फील्ड भरा.';
      return;
    }

    if (this.feedbackData.rating === 0) {
      this.errorMessage = '⚠️ कृपया रेटिंग द्या.';
      return;
    }

    if (!this.feedbackData.email) {
      this.errorMessage = '⚠️ कृपया ईमेल पत्ता द्या (Auto-Reply साठी आवश्यक).';
      return;
    }

    this.isSending = true;
    this.errorMessage = '';

    try {
      const currentDate = new Date().toLocaleString('mr-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });

      // 1. Send Admin Email
      const adminParams = {
        user_name: this.feedbackData.name,
        user_phone: this.feedbackData.phone,
        user_email: this.feedbackData.email,
        user_location: this.feedbackData.location || 'Not provided',
        user_rating: this.feedbackData.rating,
        user_service: this.feedbackData.service || 'Not specified',
        user_message: this.feedbackData.message,
        user_consent: this.feedbackData.consent ? 'होय ✅' : 'नाही ❌',
        submission_date: currentDate,
        to_email: 'nadafgroup.in@gmail.com'  // ✅ Admin goes to you
      };

      console.log('📧 Admin Params:', adminParams);

      const adminResponse = await emailjs.send(
        this.EMAILJS_SERVICE_ID,
        this.ADMIN_TEMPLATE_ID,
        adminParams,
        this.EMAILJS_PUBLIC_KEY
      );
      console.log('✅ Admin email sent:', adminResponse);

      // 2. Send Auto-Reply to Customer
      const autoReplyParams = {
        user_name: this.feedbackData.name,
        user_rating: this.feedbackData.rating,
        user_message: this.feedbackData.message,
        to_email: this.feedbackData.email  // ✅ Customer's email
      };

      console.log('📧 Auto-Reply Params:', autoReplyParams);

      const autoReplyResponse = await emailjs.send(
        this.EMAILJS_SERVICE_ID,
        this.AUTO_REPLY_TEMPLATE_ID,
        autoReplyParams,
        this.EMAILJS_PUBLIC_KEY
      );
      console.log('✅ Auto-reply sent:', autoReplyResponse);

      this.isSuccess = true;
      alert('✅ धन्यवाद! आपली प्रतिक्रिया पाठवली गेली.\n\n📧 Auto-Reply आपल्या ईमेलवर पाठवला गेला आहे.');

      setTimeout(() => {
        this.resetForm();
      }, 5000);

    } catch (error: any) {
      console.error('❌ Error:', error);
      this.errorMessage = error.text || '⚠️ ईमेल पाठवताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा.';
      alert('❌ Error: ' + (error.text || 'Unknown error'));
    } finally {
      this.isSending = false;
    }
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