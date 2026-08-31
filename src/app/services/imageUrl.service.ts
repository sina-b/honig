import { Injectable } from '@angular/core';
import { getDownloadURL, ref, Storage } from '@angular/fire/storage';

@Injectable({
  providedIn: 'root'
})
export class ImageUrlService {

  constructor(
    public storage: Storage
  ) { }

 getImageUrl(filename): Promise<string> {
    const storageRef = ref(this.storage, `assets/img/${filename}.jpg`);
    return getDownloadURL(storageRef)
      .then(function(url: string) {
        return url
      })
      .catch(function(error) {
      return error
      }
    );
  }
}
