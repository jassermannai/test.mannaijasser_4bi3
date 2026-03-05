import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AteliermannaijasserAddComponent } from './ateliermannaijasser-add.component';

describe('AteliermannaijasserAddComponent', () => {
  let component: AteliermannaijasserAddComponent;
  let fixture: ComponentFixture<AteliermannaijasserAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AteliermannaijasserAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AteliermannaijasserAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
