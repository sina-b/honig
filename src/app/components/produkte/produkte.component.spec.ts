import { ComponentFixture, TestBed } from '@angular/core/testing';
import { getApp, getApps, initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getStorage, provideStorage } from '@angular/fire/storage';

import { ProdukteComponent } from './produkte.component';

describe('ProdukteComponent', () => {
  let component: ProdukteComponent;
  let fixture: ComponentFixture<ProdukteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ ProdukteComponent ],
      providers: [
        provideFirebaseApp(() => (getApps().length ? getApp() : initializeApp({ apiKey: 'test', projectId: 'test', storageBucket: 'test.appspot.com' }))),
        provideStorage(() => getStorage())
      ]
    })
    .compileComponents();
  });


  beforeEach(() => {
    fixture = TestBed.createComponent(ProdukteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
