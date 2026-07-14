import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViolationDetailsComponent } from './violation-details.component';

describe('ViolationDetailsComponent', () => {
  let component: ViolationDetailsComponent;
  let fixture: ComponentFixture<ViolationDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViolationDetailsComponent]
    });
    fixture = TestBed.createComponent(ViolationDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
