import { ComponentFixture, TestBed } from '@angular/core/testing';
import { getApp, getApps, initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

import { NgbdModalComponent } from './order.component';

describe('NgbdModalComponent', () => {
  let component: NgbdModalComponent;
  let fixture: ComponentFixture<NgbdModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ NgbdModalComponent ],
      providers: [
        provideFirebaseApp(() => (getApps().length ? getApp() : initializeApp({ apiKey: 'test', projectId: 'test', storageBucket: 'test.appspot.com' }))),
        provideFirestore(() => getFirestore())
      ]
    })
    .compileComponents();
  });


  beforeEach(() => {
    fixture = TestBed.createComponent(NgbdModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
