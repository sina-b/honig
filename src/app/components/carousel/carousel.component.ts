import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { collection, Firestore, getDocs } from '@angular/fire/firestore';

@Component({
  selector: 'app-carousel',
  imports: [CommonModule, NgbCarouselModule],
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.scss']
})
export class CarouselComponent implements OnInit {
  constructor(
    public firestore: Firestore
  ) { }
  pauseOnHover = true;
  activeMonth = 0;

  assets_januar = []
  assets_februar = []
  assets_maerz = []
  assets_april = []
  assets_mai = []
  assets_juni = []
  assets_juli = []
  assets_august = []
  assets_september = []
  assets_oktober = []
  assets_november = []
  assets_dezember = []

  ngOnInit(): void {
    this.loadAssetList('januar', this.assets_januar)
    this.loadAssetList('februar', this.assets_februar)
    this.loadAssetList('maerz', this.assets_maerz)
    this.loadAssetList('april', this.assets_april)
    this.loadAssetList('mai', this.assets_mai)
    this.loadAssetList('juni', this.assets_juni)
    this.loadAssetList('juli', this.assets_juli)
    this.loadAssetList('august', this.assets_august)
    this.loadAssetList('september', this.assets_september)
    this.loadAssetList('oktober', this.assets_oktober)
    this.loadAssetList('november', this.assets_november)
    this.loadAssetList('dezember', this.assets_dezember)

    let active = 0;
    const buttons = document.getElementsByClassName('carousel-btn');
    const carousels = document.getElementsByClassName('page-carousel');

    Array.from(buttons).forEach((button) => {
      button.addEventListener('click', () => {
        carousels[active].classList.add('ghost');
        active = Number(button.id);
        carousels[active].classList.remove('ghost');
        // Only the active month's <ngb-carousel> is kept mounted (see *ngIf in the
        // template). With all 12 always mounted, every one of them kept auto-advancing
        // every 3s in the background even while hidden via CSS, piling up concurrent
        // ngbRunTransition/layout work that could starve other UI (e.g. the order modal).
        this.activeMonth = active;
        });
    });
  }

  loadAssetList(month, assetList) {
    getDocs(collection(this.firestore, month)).then((querySnapshot) => {
      querySnapshot.forEach((doc) => {
          assetList.push([doc.data().img, doc.data().text])
      });
    });
  }
}
