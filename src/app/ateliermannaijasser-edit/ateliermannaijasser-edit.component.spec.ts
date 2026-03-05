import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AteliermannaijasserEditComponent } from './ateliermannaijasser-edit.component';

describe('AteliermannaijasserEditComponent', () => {
  let component: AteliermannaijasserEditComponent;
  let fixture: ComponentFixture<AteliermannaijasserEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AteliermannaijasserEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AteliermannaijasserEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
