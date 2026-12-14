import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KursangeboteComponent } from './kursangebote.component';

describe('KursangeboteComponent', () => {
  let component: KursangeboteComponent;
  let fixture: ComponentFixture<KursangeboteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ KursangeboteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KursangeboteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
