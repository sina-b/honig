import { Component, OnInit } from '@angular/core';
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

export class NgbdModalContent implements OnInit {

    constructor(
        public activeModal: NgbActiveModal,
        public firestore: Firestore
        ) {
        }

    ngOnInit(): void {
        document.querySelector('.btn-content').innerHTML = 'Senden';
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
                    document.querySelector('.btn-content').innerHTML = 'Danke!';
                    btn_submit.classList.add('btn-success');
                    btn_submit.classList.remove('btn-danger');
                    btn_submit.disabled = true;

                    input_message.classList.remove('has-danger');
                    input_name.classList.remove('has-danger');
                    input_email.classList.remove('has-danger');
                    f.form.disable()

                    addDoc(collection(this.firestore, 'mail'), {
                        to: ["brandstetter.sina@gmail.com"],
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
        const modalRef = this.modalService.open(NgbdModalContent);
        modalRef.componentInstance.name = 'World';
    }
}
