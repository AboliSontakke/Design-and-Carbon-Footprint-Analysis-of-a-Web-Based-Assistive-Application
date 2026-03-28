import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonPhrases } from './common-phrases';

describe('CommonPhrases', () => {
  let component: CommonPhrases;
  let fixture: ComponentFixture<CommonPhrases>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonPhrases]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommonPhrases);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
