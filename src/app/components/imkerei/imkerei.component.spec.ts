import { ComponentFixture, TestBed } from '@angular/core/testing';
import { getApp, getApps, initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getStorage, provideStorage } from '@angular/fire/storage';

import { ImkereiComponent } from './imkerei.component';

describe('ImkereiComponent', () => {
  let component: ImkereiComponent;
  let fixture: ComponentFixture<ImkereiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ ImkereiComponent ],
      providers: [
        provideFirebaseApp(() => (getApps().length ? getApp() : initializeApp({ apiKey: 'test', projectId: 'test', storageBucket: 'test.appspot.com' }))),
        provideStorage(() => getStorage())
      ]
    })
    .compileComponents();
  });


  beforeEach(() => {
    fixture = TestBed.createComponent(ImkereiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
