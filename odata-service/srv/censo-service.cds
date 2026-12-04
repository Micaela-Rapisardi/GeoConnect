using geoconnect.censo from '../db/schema';

service CensoService {
    entity Jurisdicciones as projection on censo.Jurisdicciones;
}