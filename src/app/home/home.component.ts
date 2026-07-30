import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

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
  // CONSTRUCTOR
  // ========================================
  constructor() {
    console.log('✅ Nadaf Electricals Website Loaded!');
    console.log('📞 Contact: 7798031251');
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
  // CONTACT FORM
  // ========================================
  async sendContactEmail(): Promise<void> {
    if (this.isContactSending) return;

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
      // Open WhatsApp with the message
      const message = `नमस्कार,%20मी%20${this.contactData.name}%20(${this.contactData.phone})%20यांनी%20संपर्क%20साधला%20आहे.%0A%0A📝%20सेवा:%20${this.contactData.service}%0A📝%20संदेश:%20${this.contactData.message}`;
      const url = `https://wa.me/${this.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');

      this.contactSuccess = true;

      setTimeout(() => {
        this.resetContactForm();
      }, 3000);

    } catch (error: any) {
      console.error('❌ Contact error:', error);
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