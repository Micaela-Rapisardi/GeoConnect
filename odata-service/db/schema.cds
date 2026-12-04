namespace geoconnect.censo;

entity Jurisdicciones {
    key jurisdiccion: String(100);
    key sexo_registrado_al_nacer: String(20);

    poblacion_total: Integer;
    poblacion_viviendas_particulares: Integer;
    poblacion_viviendas_colectivas: Integer;
    poblacion_situacion_calle: String(20);
}