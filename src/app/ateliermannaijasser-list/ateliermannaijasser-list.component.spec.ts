import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AteliermannaijasserListComponent } from './ateliermannaijasser-list.component';

describe('AteliermannaijasserListComponent', () => {
  let component: AteliermannaijasserListComponent;
  let fixture: ComponentFixture<AteliermannaijasserListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AteliermannaijasserListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AteliermannaijasserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
