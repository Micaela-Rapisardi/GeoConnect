sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, JSONModel, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("ar.com.geoconnect.geoconnect.controller.Dashboard", {

        onInit() {
            const oODataModel = this.getOwnerComponent().getModel();

            const oListBinding = oODataModel.bindList(
                "/Jurisdicciones",
                null,
                null,
                [
                    new Filter(
                        "sexo_registrado_al_nacer",
                        FilterOperator.EQ,
                        "Total"
                    )
                ]
            );

            oListBinding.requestContexts(0, 100)
                .then((aContexts) => {

                    const aRecords = aContexts.map(
                        (oContext) => oContext.getObject()
                    );

                    const oNationalRecord = aRecords.find(
                        (oRecord) => /pa[ií]s/i.test(oRecord.jurisdiccion)
                    );

                    const aJurisdictionRecords = aRecords.filter(
                        (oRecord) => oRecord !== oNationalRecord
                    );

                    // Calcular el indicador porcentual de cada jurisdicción.
                    const aJurisdictions = aJurisdictionRecords.map(
                        (oRecord) => {

                            const iPopulation = Number(
                                oRecord.poblacion_total
                            );

                            const iCollective = Number(
                                oRecord.poblacion_viviendas_colectivas
                            );

                            const fIndicator = iPopulation > 0
                                ? (iCollective / iPopulation) * 100
                                : 0;

                            return {
                                name: oRecord.jurisdiccion,

                                population: iPopulation.toLocaleString("es-AR"),

                                populationValue: iPopulation,

                                collectivePopulation: iCollective,

                                indicatorValue: fIndicator,

                                indicator: fIndicator.toLocaleString(
                                    "es-AR",
                                    {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    }
                                ) + " %",

                                indicatorBar: 0
                            };
                        }
                    );

                    // Escalar las barras según el máximo provincial.
                    const fMaxIndicator = Math.max(
                        ...aJurisdictions.map(
                            (oItem) => oItem.indicatorValue
                        ),
                        0
                    );

                    aJurisdictions.forEach((oItem) => {
                        oItem.indicatorBar = fMaxIndicator > 0
                            ? (oItem.indicatorValue / fMaxIndicator) * 100
                            : 0;
                    });

                    // Calcular el indicador nacional.
                    const iNationalPopulation = oNationalRecord
                        ? Number(oNationalRecord.poblacion_total)
                        : 0;

                    const iNationalCollective = oNationalRecord
                        ? Number(oNationalRecord.poblacion_viviendas_colectivas)
                        : 0;

                    const fNationalIndicator = iNationalPopulation > 0
                        ? (iNationalCollective / iNationalPopulation) * 100
                        : 0;

                    const sNationalIndicator = fNationalIndicator.toLocaleString(
                        "es-AR",
                        {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        }
                    ) + " %";

                    // Opciones del filtro porcentual.
                    const aJurisdictionOptions = [
                        { key: "all", text: "Todos los porcentajes" },
                        { key: "0-0.3", text: "Hasta 0,30 %" },
                        { key: "0.3-0.5", text: "0,30 % a 0,50 %" },
                        { key: "0.5-0.7", text: "0,50 % a 0,70 %" },
                        { key: "0.7+", text: "Más de 0,70 %" }
                    ];

                    const oData = {
                        jurisdictions: aJurisdictions,

                        nationalTotal: iNationalPopulation,

                        nationalPopulationFormatted:
                            iNationalPopulation.toLocaleString("es-AR"),

                        nationalIndicator: sNationalIndicator,

                        jurisdictionCount: aJurisdictions.length,

                        jurisdictionOptions: aJurisdictionOptions
                    };

                    // Modelo territorial.
                    const oModel = new JSONModel(oData);
                    this.getView().setModel(oModel, "territorial");

                    // Modelo del gráfico.
                    const aChartJurisdictions = [...aJurisdictions].sort(
                        (a, b) => b.indicatorValue - a.indicatorValue
                    );

                    const oChartModel = new JSONModel({
                        jurisdictions: aChartJurisdictions
                    });

                    this.getView().setModel(oChartModel, "chart");

                    // Valores iniciales de los filtros.
                    this._sSearchQuery = "";
                    this._sSelectedJurisdiction = "all";

                    const oCounter = this.byId("resultsCounter");

                    if (oCounter) {
                        oCounter.setText(
                            aJurisdictions.length + " jurisdicciones"
                        );
                    }

                    console.log(
                        "Indicadores territoriales calculados:",
                        aJurisdictions
                    );

                    console.log(
                        "Indicador nacional:",
                        sNationalIndicator
                    );

                })
                .catch((oError) => {
                    console.error(
                        "Error al cargar los datos censales desde CAP:",
                        oError
                    );
                });
        },

        onSearch(oEvent) {
            this._sSearchQuery =
                oEvent.getParameter("newValue") || "";

            this.applyFilters();
        },

        onJurisdictionChange(oEvent) {
            this._sSelectedJurisdiction =
                oEvent.getSource().getSelectedKey();

            this.applyFilters();
        },

        applyFilters() {
            const oTable = this.byId("territorialTable");
            const oBinding = oTable.getBinding("items");

            if (!oBinding) {
                return;
            }

            const aFilters = [];

            const sQuery = (this._sSearchQuery || "")
                .trim()
                .toLowerCase();

            const sRange = this._sSelectedJurisdiction || "all";

            // Buscar por nombre.
            if (sQuery) {
                aFilters.push(
                    new Filter("name", function (sName) {
                        return sName.toLowerCase().includes(sQuery);
                    })
                );
            }

            // Filtrar por rango porcentual.
            if (sRange !== "all") {
                aFilters.push(
                    new Filter("indicatorValue", function (fValue) {

                        switch (sRange) {
                            case "0-0.3":
                                return fValue <= 0.3;

                            case "0.3-0.5":
                                return fValue > 0.3 && fValue <= 0.5;

                            case "0.5-0.7":
                                return fValue > 0.5 && fValue <= 0.7;

                            case "0.7+":
                                return fValue > 0.7;

                            default:
                                return true;
                        }
                    })
                );
            }

            // Aplicar filtros a la tabla.
            oBinding.filter(aFilters);

            // Aplicar los mismos filtros al gráfico.
            const aAllJurisdictions = this.getView()
                .getModel("territorial")
                .getProperty("/jurisdictions");

            const aFilteredJurisdictions = aAllJurisdictions.filter(
                (oItem) => {

                    const bMatchesSearch = !sQuery ||
                        oItem.name.toLowerCase().includes(sQuery);

                    let bMatchesRange = true;

                    switch (sRange) {
                        case "0-0.3":
                            bMatchesRange = oItem.indicatorValue <= 0.3;
                            break;

                        case "0.3-0.5":
                            bMatchesRange =
                                oItem.indicatorValue > 0.3 &&
                                oItem.indicatorValue <= 0.5;
                            break;

                        case "0.5-0.7":
                            bMatchesRange =
                                oItem.indicatorValue > 0.5 &&
                                oItem.indicatorValue <= 0.7;
                            break;

                        case "0.7+":
                            bMatchesRange = oItem.indicatorValue > 0.7;
                            break;
                    }

                    return bMatchesSearch && bMatchesRange;
                }
            );

            aFilteredJurisdictions.sort(
                (a, b) => b.indicatorValue - a.indicatorValue
            );

            this.getView().getModel("chart").setProperty(
                "/jurisdictions",
                aFilteredJurisdictions
            );

            // Actualizar contador.
            const iVisible = oBinding.getLength();
            const oCounter = this.byId("resultsCounter");

            if (oCounter) {
                oCounter.setText(
                    iVisible + (
                        iVisible === 1
                            ? " jurisdicción encontrada"
                            : " jurisdicciones encontradas"
                    )
                );
            }
        }

    });
});