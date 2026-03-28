import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextReader } from './text-reader';

describe('TextReader', () => {
  let component: TextReader;
  let fixture: ComponentFixture<TextReader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextReader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextReader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
