import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { NgbModal, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { addDoc, collection, Firestore } from '@angular/fire/firestore';

@Component({
    selector: 'app-modal-content',
    imports: [CommonModule, FormsModule],
    templateUrl: './modal.component.html',
    styleUrls: ['./order.component.scss']
})

export class NgbdModalContent {

    btnContent = 'Senden';

    constructor(
        public activeModal: NgbActiveModal,
        public firestore: Firestore
        ) {
        }

    onSubmit(f: NgForm) {
        const regexp = new RegExp('[a-zA-Z0-9_\\.\\+-]+@[a-zA-Z0-9-]+\\.[a-zA-Z0-9-\\.]+')
        const input_name = document.getElementById('input_name')
        const input_email = document.getElementById('input_email')
        const input_message = document.getElementById('input_message')
        const btn_submit = document.getElementById('btn_submit') as HTMLInputElement

        const input = f.value

        if (input.name != undefined) {
            if (regexp.test(input.email) == true) {
                if (input.message != undefined) {
                    this.btnContent = 'Danke!';
                    btn_submit.classList.add('btn-success');
                    btn_submit.classList.remove('btn-danger');
                    btn_submit.disabled = true;

                    input_message.classList.remove('has-danger');
                    input_name.classList.remove('has-danger');
                    input_email.classList.remove('has-danger');
                    f.form.reset()
                    f.form.disable()

                    addDoc(collection(this.firestore, 'mail'), {
                        to: ["armin.brandstetter@gmail.com"],
                        message: {
                            subject: "Neue Bestellung",
                            html: `Neue Nachricht von ${input.name}, ${input.email}: ${input.message}`
                        }
                    })
                    .then(function(docRef) {
                        console.log("Document written with ID: ", docRef.id);
                    })
                    .catch(function(error) {
                        console.error("Error adding document: ", error);
                    });

                    addDoc(collection(this.firestore, 'mail'), {
                        to: [input.email],
                        message: {
                            subject: "Bestellbestätigung Honig",
                            html: `Hallo ${input.name}, <br>
                                    vielen Dank für Ihre Bestellung! <br>
                                    Wir melden uns bei Ihnen. <br>
                                    <br>
                                    Viele Grüße, <br>
                                    Imkerei Brandstetter`
                        }
                    })
                    .then(function(docRef) {
                        console.log("Document written with ID: ", docRef.id);
                    })
                    .catch(function(error) {
                        console.error("Error adding document: ", error);
                    });
                }
                else {
                    input_message.classList.add('has-danger');
                    console.log('no message')
                }
            }
            else {
                input_email.classList.add('has-danger');
                console.log('email invalid')
            }
        }
        else {
            input_name.classList.add('has-danger');
            console.log('name required')
        }
    }
  }

@Component({
    selector: 'app-order-component',
    templateUrl: './order.component.html'
})
export class NgbdModalComponent {
    constructor(private modalService: NgbModal) {}
    open() {
        // Guard against stacking multiple modals: a fast double/triple-click on this button
        // used to open one NgbModalWindow per click, and each one's own _setFocus() call then
        // fought the others over document.activeElement - that focus/scroll ping-pong is what
        // showed up as several seconds of repeated _setFocus/_show/scroll activity in profiling.
        if (this.modalService.hasOpenModals()) {
            return;
        }
        // animation: false skips ng-bootstrap's CSS-transition-based open/close sequence
        // (ngbRunTransition + its RxJS timer/transitionend race), which measured multiple
        // seconds of main-thread stall when run alongside the page's other ngbRunTransition
        // users (the carousel) - see carousel.component.html's matching [animation]="false".
        const modalRef = this.modalService.open(NgbdModalContent, { animation: false });
        modalRef.componentInstance.name = 'World';
    }
}
