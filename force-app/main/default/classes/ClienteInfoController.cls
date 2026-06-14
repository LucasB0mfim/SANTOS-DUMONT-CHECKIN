public with sharing class ClienteInfoController {
    
    @AuraEnabled(cacheable=true)
    public static Account getClienteInfo(Id checkInId) {
        
        Check_In__c checkIn = [
            SELECT Cliente__c 
            FROM Check_In__c 
            WHERE Id = :checkInId 
            LIMIT 1
        ];
        
        return [
            SELECT Id,
                   Name,
                   Email__c,
                   Phone,
                   Necessita_Cuidados_Especiais__c
            FROM Account
            WHERE Id = :checkIn.Cliente__c
            LIMIT 1
        ];
    }
}