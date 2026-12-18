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
  // SERVICES DATA
  // ========================================
  services = [
    {
      title: 'सबमर्सिबल पंप',
      description: 'विक्री, सर्व्हिस व दुरुस्ती',
      icon: 'fas fa-water',
      image: 'assets/images/services/submersible-pump.jpg',
      ariaLabel: 'सबमर्सिबल पंप सेवा'
    },
    {
      title: 'बोअरवेल पंप',
      description: 'बसविणे, सर्व्हिसिंग व दुरुस्ती',
      icon: 'fas fa-oil-can',
      image: 'assets/images/services/borewell-pump.jpg',
      ariaLabel: 'बोअरवेल पंप सेवा'
    },
    {
      title: 'मोटार रिवाइंडिंग',
      description: 'तज्ञ रिवाइंडिंग सेवा',
      icon: 'fas fa-sync',
      image: 'assets/images/services/motor-rewinding.jpg',
      ariaLabel: 'मोटार रिवाइंडिंग सेवा'
    },
    {
      title: 'ओपनवेल पंप',
      description: 'विक्री, सर्व्हिस व दुरुस्ती',
      icon: 'fas fa-tint',
      image: 'assets/images/services/openwell-pump.jpg',
      ariaLabel: 'ओपनवेल पंप सेवा'
    },
    {
      title: 'इलेक्ट्रिकल सेवा',
      description: 'ट्रबलशूटिंग व दुरुस्ती',
      icon: 'fas fa-bolt',
      image: 'assets/images/services/electrical-service.jpg',
      ariaLabel: 'इलेक्ट्रिकल सेवा'
    },
    {
      title: 'स्टार्टर पॅनेल',
      description: 'दुरुस्ती व बदली',
      icon: 'fas fa-cogs',
      image: 'assets/images/services/starter-panel.jpg',
      ariaLabel: 'स्टार्टर पॅनेल सेवा'
    },
    {
      title: 'स्पेअर पार्ट्स',
      description: 'मूळ स्पेअर पार्ट्स उपलब्ध',
      icon: 'fas fa-tachometer-alt',
      image: 'assets/images/services/spare-parts.jpg',
      ariaLabel: 'स्पेअर पार्ट्स सेवा'
    },
    {
      title: 'पंप बसविणे',
      description: 'तज्ञ बसविणे सेवा',
      icon: 'fas fa-tools',
      image: 'assets/images/services/pump-installation.jpg',
      ariaLabel: 'पंप बसविणे सेवा'
    }
  ];

  // ========================================
  // WHATSAPP NUMBER
  // ========================================
  private readonly WHATSAPP_NUMBER = '917798031251';

  // ========================================
  // FEEDBACK DATA
  // ========================================
  feedbacks: any[] = [
    {
      name: 'रवी पाटील',
      location: 'शिरोळ',
      rating: 5,
      message: 'नदाफ इलेक्ट्रिकल्सची सेवा खूप चांगली आहे. पंप दुरुस्ती जलद आणि कार्यक्षम. वाजवी दर.',
      date: '२ दिवसांपूर्वी'
    },
    {
      name: 'सुनीता देशमुख',
      location: 'नांदणी',
      rating: 5,
      message: 'सबमर्सिबल पंप बसवण्यात उत्तम मदत. तंत्रज्ञ खूप अनुभवी आणि मदतशील.',
      date: '५ दिवसांपूर्वी'
    },
    {
      name: 'अजय जाधव',
      location: 'कोल्हापूर',
      rating: 4,
      message: 'मोटार रिवाइंडिंग उत्तम केले. पंप आता नवीनसारखा चालतो.',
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
    console.log('✅ Nadaf Electricals Website Loaded!');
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

      const adminParams = {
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

      console.log('📧 Sending contact email to admin...', adminParams);

      const response = await emailjs.send(
        this.EMAILJS_SERVICE_ID,
        this.CONTACT_TEMPLATE_ID,
        adminParams,
        this.EMAILJS_PUBLIC_KEY
      );

      console.log('✅ Contact email sent successfully!', response);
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
  // WHATSAPP METHODS
  // ========================================
  openWhatsApp(): void {
    const message = 'नमस्कार,%20मला%20नदाफ%20इलेक्ट्रिकल्सच्या%20सेवांबद्दल%20अधिक%20माहिती%20हवी%20होती.';
    const url = `https://wa.me/${this.WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, '_blank');
  }

  sendWhatsAppMessage(service: string): void {
    const message = `नमस्कार,%20मला%20${service}%20सेवेबद्दल%20अधिक%20माहिती%20हवी%20होती.`;
    const url = `https://wa.me/${this.WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, '_blank');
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