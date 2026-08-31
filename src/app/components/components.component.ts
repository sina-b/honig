import { Component, OnInit, Renderer2 } from '@angular/core';
import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';

import { ImkereiComponent } from './imkerei/imkerei.component';
import { ProdukteComponent } from './produkte/produkte.component';
import { CarouselComponent } from './carousel/carousel.component';
import { HonigComponent } from './honig/honig.component';

@Component({
    selector: 'app-components',
    imports: [ImkereiComponent, ProdukteComponent, CarouselComponent, HonigComponent],
    templateUrl: './components.component.html',
    styles: [`
    ngb-progressbar {
        margin-top: 5rem;
    }
    `]
})

export class ComponentsComponent implements OnInit {
    page = 4;
    page1 = 5;
    focus;
    focus1;
    focus2;
    date: {year: number, month: number};
    model: NgbDateStruct;
    constructor(
        private renderer : Renderer2) {}

    isWeekend(date: NgbDateStruct) {
        const d = new Date(date.year, date.month - 1, date.day);
        return d.getDay() === 0 || d.getDay() === 6;
    }

    isDisabled(date: NgbDateStruct, current: {month: number}) {
        return date.month !== current.month;
    }

    ngOnInit() {
        const input_group = document.getElementsByClassName('input-group');
        for (const group of Array.from(input_group)) {
            group.children[0].addEventListener('focus', function (){
                group.classList.add('input-group-focus');
            });
            group.children[0].addEventListener('blur', function (){
                group.classList.remove('input-group-focus');
            });
        }
    }
}
