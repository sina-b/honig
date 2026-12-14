import { ComponentFixture, TestBed } from '@angular/core/testing';
import { getApp, getApps, initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

import { CarouselComponent } from './carousel.component';

describe('CarouselComponent', () => {
  let component: CarouselComponent;
  let fixture: ComponentFixture<CarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ CarouselComponent ],
      providers: [
        provideFirebaseApp(() => (getApps().length ? getApp() : initializeApp({ apiKey: 'test', projectId: 'test', storageBucket: 'test.appspot.com' }))),
        provideFirestore(() => getFirestore())
      ]
    })
    .compileComponents();
  });


  beforeEach(() => {
    fixture = TestBed.createComponent(CarouselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
