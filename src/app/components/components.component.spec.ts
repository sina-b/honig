import { ComponentFixture, TestBed } from '@angular/core/testing';
import { getApp, getApps, initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getStorage, provideStorage } from '@angular/fire/storage';

import { ComponentsComponent } from './components.component';

describe('ComponentsComponent', () => {
  let component: ComponentsComponent;
  let fixture: ComponentFixture<ComponentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ ComponentsComponent ],
      providers: [
        provideFirebaseApp(() => (getApps().length ? getApp() : initializeApp({ apiKey: 'test', projectId: 'test', storageBucket: 'test.appspot.com' }))),
        provideFirestore(() => getFirestore()),
        provideStorage(() => getStorage())
      ]
    })
    .compileComponents();
  });


  beforeEach(() => {
    fixture = TestBed.createComponent(ComponentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
