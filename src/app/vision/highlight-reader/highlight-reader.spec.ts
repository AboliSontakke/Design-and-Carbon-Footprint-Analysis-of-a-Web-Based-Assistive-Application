import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HighlightReader } from './highlight-reader';

describe('HighlightReader', () => {
  let component: HighlightReader;
  let fixture: ComponentFixture<HighlightReader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HighlightReader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HighlightReader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
