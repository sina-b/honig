import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HonigComponent } from './honig.component';

describe('HonigComponent', () => {
  let component: HonigComponent;
  let fixture: ComponentFixture<HonigComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HonigComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HonigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
