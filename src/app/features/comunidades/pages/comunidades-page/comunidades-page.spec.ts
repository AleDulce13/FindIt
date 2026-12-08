import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComunidadesPage } from './comunidades-page';

describe('ComunidadesPage', () => {
  let component: ComunidadesPage;
  let fixture: ComponentFixture<ComunidadesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComunidadesPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ComunidadesPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
