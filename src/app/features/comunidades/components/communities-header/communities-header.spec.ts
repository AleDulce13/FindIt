import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunitiesHeader } from './communities-header';

describe('CommunitiesHeader', () => {
  let component: CommunitiesHeader;
  let fixture: ComponentFixture<CommunitiesHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunitiesHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(CommunitiesHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
