import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-whatsapp-services',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './whatsapp-services.component.html',
  styleUrl: './whatsapp-services.component.scss'
})
export class WhatsappServicesComponent {
  // ========================================
  // WHATSAPP NUMBER
  // ========================================
  private readonly WHATSAPP_NUMBER = '917798031251';

  // ========================================
  // SERVICES LIST
  // ========================================
  services = [
    {
      id: 1,
      name: 'सबमर्सिबल पंप विक्री',
      description: 'सर्व प्रकारच्या सबमर्सिबल पंपांची विक्री',
      icon: 'fas fa-water',
      image: 'assets/images/services/submersible-pump.jpg',
      color: 'linear-gradient(135deg, #1a3a4a, #2c5f7a)',
      message: 'सबमर्सिबल पंप विक्रीबद्दल अधिक माहिती हवी आहे.'
    },
    {
      id: 2,
      name: 'बोअरवेल पंप बसविणे',
      description: 'बोअरवेल पंप बसविणे व सर्व्हिस',
      icon: 'fas fa-drill',
      image: 'assets/images/services/borewell-pump.jpg',
      color: 'linear-gradient(135deg, #2c5f7a, #4a8aa8)',
      message: 'बोअरवेल पंप बसविण्यासाठी संपर्क साधा.'
    },
    {
      id: 3,
      name: 'सबमर्सिबल पंप दुरुस्ती',
      description: 'तज्ञ दुरुस्ती सेवा',
      icon: 'fas fa-wrench',
      image: 'assets/images/services/pump-installation.jpg',
      color: 'linear-gradient(135deg, #d4a853, #e8c87a)',
      message: 'माझा सबमर्सिबल पंप खराब झाला आहे, दुरुस्ती करायची आहे.'
    },
    {
      id: 4,
      name: 'मोटार रिवाइंडिंग',
      description: 'मोटार रिवाइंडिंग व दुरुस्ती',
      icon: 'fas fa-sync',
      image: 'assets/images/services/motor-rewinding.jpg',
      color: 'linear-gradient(135deg, #25d366, #128C7E)',
      message: 'मोटार रिवाइंडिंग करायचे आहे.'
    },
    {
      id: 5,
      name: 'इलेक्ट्रिकल ट्रबलशूटिंग',
      description: 'इलेक्ट्रिकल समस्यांचे निवारण',
      icon: 'fas fa-bolt',
      image: 'assets/images/services/electrical-service.jpg',
      color: 'linear-gradient(135deg, #f59e0b, #f97316)',
      message: 'इलेक्ट्रिकल समस्या आहे, तज्ञाची आवश्यकता आहे.'
    },
    {
      id: 6,
      name: 'स्टार्टर पॅनेल दुरुस्ती',
      description: 'स्टार्टर पॅनेल दुरुस्ती व बदली',
      icon: 'fas fa-cogs',
      image: 'assets/images/services/starter-panel.jpg',
      color: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
      message: 'स्टार्टर पॅनेल दुरुस्ती करायची आहे.'
    }
  ];

  // ========================================
  // MESSAGE TEMPLATES
  // ========================================
  messageTemplates = [
    '📞 कृपया मला कॉल करा',
    '💬 मला अधिक माहिती हवी आहे',
    '📅 सेवेसाठी वेळ निश्चित करा',
    '💰 दर किती आहे?',
    '🏠 घरी येऊन सेवा देता का?'
  ];

  // ========================================
  // QUICK LINKS
  // ========================================
  quickLinks = [
    { icon: 'fas fa-phone-alt', label: 'कॉल करा', action: 'call' },
    { icon: 'fab fa-whatsapp', label: 'WhatsApp', action: 'whatsapp' },
    { icon: 'fas fa-envelope', label: 'ईमेल', action: 'email' },
    { icon: 'fas fa-map-marker-alt', label: 'पत्ता', action: 'address' }
  ];

  // ========================================
  // SELECTED SERVICE
  // ========================================
  selectedService: any = null;
  customMessage: string = '';

  // ========================================
  // SELECT SERVICE
  // ========================================
  selectService(service: any): void {
    this.selectedService = service;
    this.customMessage = '';
    // Scroll to chat section
    setTimeout(() => {
      document.querySelector('.chat-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

  // ========================================
  // CLOSE CHAT
  // ========================================
  closeChat(): void {
    this.selectedService = null;
    this.customMessage = '';
  }

  // ========================================
  // SEND WHATSAPP MESSAGE WITH TEMPLATE
  // ========================================
  sendWhatsAppMessage(service: any, template: string): void {
    const message = `नमस्कार, %F0%9F%91%8B%0A%0A%F0%9F%92%AC *मला ${service.name} सेवेबद्दल अधिक माहिती हवी होती.*%0A%0A📝 ${template}%0A%0A%F0%9F%99%8F कृपया मला लवकर संपर्क करा.`;
    const url = `https://wa.me/${this.WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, '_blank');
  }

  // ========================================
  // SEND CUSTOM MESSAGE
  // ========================================
  sendCustomMessage(service: any): void {
    if (!this.customMessage.trim()) {
      alert('⚠️ कृपया संदेश लिहा.');
      return;
    }
    const message = `नमस्कार, %F0%9F%91%8B%0A%0A%F0%9F%92%AC *मला ${service.name} सेवेबद्दल अधिक माहिती हवी होती.*%0A%0A📝 ${this.customMessage}%0A%0A%F0%9F%99%8F कृपया मला लवकर संपर्क करा.`;
    const url = `https://wa.me/${this.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    this.customMessage = '';
  }

  // ========================================
  // SEND DIRECT MESSAGE
  // ========================================
  sendDirectMessage(quick: any): void {
    if (quick.action === 'whatsapp') {
      const message = 'नमस्कार, %F0%9F%91%8B%0A%0A%F0%9F%92%AC *मला नदाफ इलेक्ट्रिकल्सच्या सेवांबद्दल अधिक माहिती हवी होती.*%0A%0A%F0%9F%99%8F कृपया मला लवकर संपर्क करा.';
      const url = `https://wa.me/${this.WHATSAPP_NUMBER}?text=${message}`;
      window.open(url, '_blank');
    } else if (quick.action === 'call') {
      window.location.href = 'tel:7798031251';
    } else if (quick.action === 'email') {
      window.location.href = 'mailto:nadafgroup.in@gmail.com';
    } else if (quick.action === 'address') {
      alert('📍 रेणुका मंदिराजवळ, मु.पो. नांदणी, ता. शिरोळ, जि. कोल्हापूर, महाराष्ट्र - 416102\nNear Renuka Mandir, A/P: Nandani, Tal: Shirol, Dist: Kolhapur, Maharashtra - 416102');
    }
  }
}