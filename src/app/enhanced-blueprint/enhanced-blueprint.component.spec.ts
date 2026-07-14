import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnhancedBlueprintComponent } from './enhanced-blueprint.component';

describe('EnhancedBlueprintComponent', () => {
  let component: EnhancedBlueprintComponent;
  let fixture: ComponentFixture<EnhancedBlueprintComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EnhancedBlueprintComponent]
    });
    fixture = TestBed.createComponent(EnhancedBlueprintComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
