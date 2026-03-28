import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoiceSettings } from './voice-settings';

describe('VoiceSettings', () => {
  let component: VoiceSettings;
  let fixture: ComponentFixture<VoiceSettings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoiceSettings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoiceSettings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
