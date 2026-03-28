import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LiveTranscriptionComponent } from './live-transcription';

describe('LiveTranscriptionComponent', () => {
  let component: LiveTranscriptionComponent;
  let fixture: ComponentFixture<LiveTranscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveTranscriptionComponent]   // because it's standalone
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiveTranscriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
