import { LightningElement, api, wire } from 'lwc';
import getClienteInfo from '@salesforce/apex/ClienteInfoController.getClienteInfo';

export default class ClienteInfo extends LightningElement {
    @api recordId;
    cliente;
    error;

    @wire(getClienteInfo, { checkInId: '$recordId' })
    handleCliente({ data, error }) {
        if (data) {
            this.cliente = data;
        } else {
            this.error = error;
        }
    }
}