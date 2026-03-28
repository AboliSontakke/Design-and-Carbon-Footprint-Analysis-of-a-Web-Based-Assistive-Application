import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoCaption } from './video-caption';

describe('VideoCaption', () => {
  let component: VideoCaption;
  let fixture: ComponentFixture<VideoCaption>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoCaption]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoCaption);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
