import { LightningElement, api, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import CUIDADOS_FIELD from '@salesforce/schema/Account.Necessita_Cuidados_Especiais__c';

export default class AlertaCuidadosEspeciais extends LightningElement {
    @api recordId;

    @wire(getRecord, { recordId: '$recordId', fields: [CUIDADOS_FIELD] })
    account;

    get precisaCuidados() {
        return getFieldValue(this.account.data, CUIDADOS_FIELD);
    }
}