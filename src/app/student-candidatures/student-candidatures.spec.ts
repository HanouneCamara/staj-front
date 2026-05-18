import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentCandidatures } from './student-candidatures';

describe('StudentCandidatures', () => {
  let component: StudentCandidatures;
  let fixture: ComponentFixture<StudentCandidatures>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StudentCandidatures],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentCandidatures);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
