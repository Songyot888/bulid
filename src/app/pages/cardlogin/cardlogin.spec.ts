import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cardlogin } from './cardlogin';

describe('Cardlogin', () => {
  let component: Cardlogin;
  let fixture: ComponentFixture<Cardlogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cardlogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cardlogin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
