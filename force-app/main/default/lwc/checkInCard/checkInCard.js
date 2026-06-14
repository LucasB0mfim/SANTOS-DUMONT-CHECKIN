import { LightningElement, api, wire } from 'lwc';
import getCheckIns from '@salesforce/apex/CheckInController.getCheckIns';

export default class CheckInCard extends LightningElement {
    @api recordId;
    checkIns = [];
    error;

    @wire(getCheckIns, { accountId: '$recordId' })
    wiredCheckIns({ data, error }) {
        if (data) {
            this.checkIns = data;
        } else if (error) {
            this.error = error;
        }
    }
}