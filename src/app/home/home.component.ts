import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  // ========================================
  // NAVIGATION PROPERTIES
  // ========================================
  isMenuOpen: boolean = false;
  showScrollTop: boolean = false;
  isScrolled: boolean = false;

  // ========================================
  // CONTACT FORM DATA
  // ========================================
  contactData = {
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  };
  isContactSending: boolean = false;
  contactSuccess: boolean = false;

  // ========================================
  // FEEDBACK DATA
  // ========================================
  feedbacks: any[] = [
    {
      name: 'रवी पाटील',
      location: 'शिरोळ',
      rating: 5,
      message: 'नदाफ इलेक्ट्रिकलची सेवा खूप चांगली आहे. पंप दुरुस्ती जलद आणि कार्यक्षम. वाजवी दर. मी नक्कीच पुन्हा सेवा घेईन.',
      date: '२ दिवसांपूर्वी'
    },
    {
      name: 'सुनीता देशमुख',
      location: 'नांदणी',
      rating: 5,
      message: 'सबमर्सिबल पंप बसवण्यात उत्तम मदत. तंत्रज्ञ खूप अनुभवी आणि मदतशील. सेवेचा दर्जा उत्कृष्ट.',
      date: '५ दिवसांपूर्वी'
    },
    {
      name: 'अजय जाधव',
      location: 'कोल्हापूर',
      rating: 4,
      message: 'मोटार रिवाइंडिंग उत्तम केले. पंप आता नवीनसारखा चालतो. सेवा वेळेवर आणि गुणवत्तापूर्ण.',
      date: '१ आठवड्यापूर्वी'
    }
  ];

  // ========================================
  // EMAILJS CREDENTIALS
  // ========================================
  private readonly EMAILJS_PUBLIC_KEY = '8ArkQ8zQwZvvvu5a1';
  private readonly EMAILJS_SERVICE_ID = 'service_7ekl9sw';
  private readonly CONTACT_TEMPLATE_ID = 'template_7ivshlm';

  // ========================================
  // CONSTRUCTOR
  // ========================================
  constructor() {
    emailjs.init(this.EMAILJS_PUBLIC_KEY);
    console.log('✅ EmailJS initialized for contact form!');
  }

  // ========================================
  // SEND CONTACT EMAIL
  // ========================================
  async sendContactEmail(): Promise<void> {
    if (this.isContactSending) return;

    // Validation
    if (!this.contactData.name || !this.contactData.phone || !this.contactData.message) {
      alert('⚠️ कृपया सर्व आवश्यक फील्ड भरा.');
      return;
    }

    if (!this.contactData.service) {
      alert('⚠️ कृपया सेवा निवडा.');
      return;
    }

    this.isContactSending = true;
    this.contactSuccess = false;

    try {
      const currentDate = new Date().toLocaleString('mr-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });

      const contactParams = {
        user_name: this.contactData.name,
        user_phone: this.contactData.phone,
        user_email: this.contactData.email || 'Not provided',
        user_location: 'Contact Form',
        user_rating: 'N/A',
        user_service: this.contactData.service,
        user_message: this.contactData.message,
        user_consent: 'होय ✅',
        submission_date: currentDate,
        to_email: 'nadafgroup.in@gmail.com'
      };

      console.log('📧 Sending contact email...', contactParams);

      await emailjs.send(
        this.EMAILJS_SERVICE_ID,
        this.CONTACT_TEMPLATE_ID,
        contactParams,
        this.EMAILJS_PUBLIC_KEY
      );

      console.log('✅ Contact email sent!');
      this.contactSuccess = true;

      setTimeout(() => {
        this.resetContactForm();
      }, 3000);

    } catch (error: any) {
      console.error('❌ Contact email error:', error);
      alert('⚠️ संदेश पाठवताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा.');
    } finally {
      this.isContactSending = false;
    }
  }

  resetContactForm(): void {
    this.contactData = {
      name: '',
      phone: '',
      email: '',
      service: '',
      message: ''
    };
    this.contactSuccess = false;
  }

  // ========================================
  // NAVIGATION METHODS
  // ========================================
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    if (this.isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    document.body.style.overflow = '';
  }

  @HostListener('window:resize', [])
  onResize(): void {
    if (window.innerWidth >= 768 && this.isMenuOpen) {
      this.closeMenu();
    }
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    this.showScrollTop = scrollY > 300;
    this.isScrolled = scrollY > 50;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ========================================
  // FEEDBACK STAR RATING HELPERS
  // ========================================
  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }

  getEmptyStars(rating: number): number[] {
    return Array(5 - rating).fill(0);
  }

  // ========================================
  // SUBMIT FEEDBACK
  // ========================================
  submitFeedback(event: Event): void {
    event.preventDefault();
    
    const name = (document.getElementById('feedbackName') as HTMLInputElement)?.value;
    const phone = (document.getElementById('feedbackPhone') as HTMLInputElement)?.value;
    const email = (document.getElementById('feedbackEmail') as HTMLInputElement)?.value;
    const location = (document.getElementById('feedbackLocation') as HTMLInputElement)?.value;
    const message = (document.getElementById('feedbackMessage') as HTMLTextAreaElement)?.value;
    const ratingInput = document.querySelector('input[name="rating"]:checked') as HTMLInputElement;
    const rating = ratingInput ? parseInt(ratingInput.value) : 5;
    const consent = (document.getElementById('feedbackConsent') as HTMLInputElement)?.checked;

    if (!name || !phone || !message) {
      alert('कृपया सर्व आवश्यक फील्ड भरा.');
      return;
    }

    const newFeedback = {
      name: name,
      location: location || 'ग्राहक',
      rating: rating,
      message: message,
      date: 'आत्ताच'
    };

    this.feedbacks.unshift(newFeedback);
    (document.getElementById('feedbackForm') as HTMLFormElement)?.reset();
    alert('धन्यवाद! आपली प्रतिक्रिया यशस्वीरित्या पाठवली गेली. 🎉');
  }
}