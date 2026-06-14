public with sharing class CheckInController {
    
    @AuraEnabled(cacheable=true)
    public static List<Check_In__c> getCheckIns(Id accountId) {
        return [
            SELECT
                Id, 
                Name, 
                Numero_do_Assento__c, 
                Horario_do_Voo__c, 
                Horario_de_Check_in__c,
                Status__c
            FROM Check_In__c
            WHERE Cliente__c = :accountId
            ORDER BY Horario_do_Voo__c DESC
        ];
    }
}