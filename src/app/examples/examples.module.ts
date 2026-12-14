import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { ImpressumComponent } from './impressum/impressum.component';
import { SachkundenachweisComponent } from './sachkundenachweis/sachkundenachweis.component';
import { KursangeboteComponent } from './kursangebote/kursangebote.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        NgbModule,
    ],
    declarations: [
        ImpressumComponent,
        SachkundenachweisComponent,
        KursangeboteComponent
    ]
})
export class ExamplesModule { }
