import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhatsappServicesComponent } from './whatsapp-services.component';

describe('WhatsappServicesComponent', () => {
  let component: WhatsappServicesComponent;
  let fixture: ComponentFixture<WhatsappServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatsappServicesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WhatsappServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
