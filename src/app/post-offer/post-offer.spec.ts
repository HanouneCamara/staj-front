import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostOffer } from './post-offer';

describe('PostOffer', () => {
  let component: PostOffer;
  let fixture: ComponentFixture<PostOffer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PostOffer],
    }).compileComponents();

    fixture = TestBed.createComponent(PostOffer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
