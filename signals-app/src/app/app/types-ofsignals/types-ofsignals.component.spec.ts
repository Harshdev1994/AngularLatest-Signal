import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypesOfsignalsComponent } from './types-ofsignals.component';

describe('TypesOfsignalsComponent', () => {
  let component: TypesOfsignalsComponent;
  let fixture: ComponentFixture<TypesOfsignalsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypesOfsignalsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TypesOfsignalsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
