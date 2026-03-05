import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AteliermannaijasserDetailsComponent } from './ateliermannaijasser-details.component';

describe('AteliermannaijasserDetailsComponent', () => {
  let component: AteliermannaijasserDetailsComponent;
  let fixture: ComponentFixture<AteliermannaijasserDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AteliermannaijasserDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AteliermannaijasserDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
