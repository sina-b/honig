import { TestBed } from '@angular/core/testing';
import { getApp, getApps, initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getStorage, provideStorage } from '@angular/fire/storage';

import { ImageUrlService } from './imageUrl.service';

describe('ImageUrlsService', () => {
  let service: ImageUrlService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideFirebaseApp(() => (getApps().length ? getApp() : initializeApp({ apiKey: 'test', projectId: 'test', storageBucket: 'test.appspot.com' }))),
        provideStorage(() => getStorage())
      ]
    });
    service = TestBed.inject(ImageUrlService);
  });


  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
