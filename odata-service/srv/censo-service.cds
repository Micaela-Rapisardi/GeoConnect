using geoconnect.censo from '../db/schema';

@requires: 'any'
service CensoService {
    @readonly
    entity Jurisdicciones as projection on censo.Jurisdicciones;
}