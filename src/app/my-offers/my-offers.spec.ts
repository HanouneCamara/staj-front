import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyOffers } from './my-offers';

describe('MyOffers', () => {
  let component: MyOffers;
  let fixture: ComponentFixture<MyOffers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MyOffers],
    }).compileComponents();

    fixture = TestBed.createComponent(MyOffers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
