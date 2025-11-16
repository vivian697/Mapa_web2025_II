var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_cuscolistado_iiee_1 = new ol.format.GeoJSON();
var features_cuscolistado_iiee_1 = format_cuscolistado_iiee_1.readFeatures(json_cuscolistado_iiee_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_cuscolistado_iiee_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_cuscolistado_iiee_1.addFeatures(features_cuscolistado_iiee_1);
var lyr_cuscolistado_iiee_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_cuscolistado_iiee_1, 
                style: style_cuscolistado_iiee_1,
                popuplayertitle: 'cuscolistado_iiee',
                interactive: true,
                title: '<img src="styles/legend/cuscolistado_iiee_1.png" /> cuscolistado_iiee'
            });
var format_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2 = new ol.format.GeoJSON();
var features_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2 = format_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2.readFeatures(json_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2.addFeatures(features_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2);
var lyr_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2, 
                style: style_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2,
                popuplayertitle: 'Cusco_hipervinculos — cuscolistado_iiee_hipervinculos',
                interactive: true,
                title: '<img src="styles/legend/Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2.png" /> Cusco_hipervinculos — cuscolistado_iiee_hipervinculos'
            });
var format_CUSCOlistado_iiee_3 = new ol.format.GeoJSON();
var features_CUSCOlistado_iiee_3 = format_CUSCOlistado_iiee_3.readFeatures(json_CUSCOlistado_iiee_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CUSCOlistado_iiee_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CUSCOlistado_iiee_3.addFeatures(features_CUSCOlistado_iiee_3);
var lyr_CUSCOlistado_iiee_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CUSCOlistado_iiee_3, 
                style: style_CUSCOlistado_iiee_3,
                popuplayertitle: 'CUSCO-listado_iiee',
                interactive: true,
                title: 'CUSCO-listado_iiee'
            });
var format_departamento_4 = new ol.format.GeoJSON();
var features_departamento_4 = format_departamento_4.readFeatures(json_departamento_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_departamento_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_departamento_4.addFeatures(features_departamento_4);
var lyr_departamento_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_departamento_4, 
                style: style_departamento_4,
                popuplayertitle: 'departamento',
                interactive: true,
                title: '<img src="styles/legend/departamento_4.png" /> departamento'
            });
var format_rvd_eje_5 = new ol.format.GeoJSON();
var features_rvd_eje_5 = format_rvd_eje_5.readFeatures(json_rvd_eje_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rvd_eje_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rvd_eje_5.addFeatures(features_rvd_eje_5);
var lyr_rvd_eje_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rvd_eje_5, 
                style: style_rvd_eje_5,
                popuplayertitle: 'rvd_eje',
                interactive: true,
                title: '<img src="styles/legend/rvd_eje_5.png" /> rvd_eje'
            });
var format_CUSCOlistado_iiee_6 = new ol.format.GeoJSON();
var features_CUSCOlistado_iiee_6 = format_CUSCOlistado_iiee_6.readFeatures(json_CUSCOlistado_iiee_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CUSCOlistado_iiee_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CUSCOlistado_iiee_6.addFeatures(features_CUSCOlistado_iiee_6);
var lyr_CUSCOlistado_iiee_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CUSCOlistado_iiee_6, 
                style: style_CUSCOlistado_iiee_6,
                popuplayertitle: 'CUSCO-listado_iiee',
                interactive: true,
                title: 'CUSCO-listado_iiee'
            });

lyr_OSMStandard_0.setVisible(true);lyr_cuscolistado_iiee_1.setVisible(true);lyr_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2.setVisible(true);lyr_CUSCOlistado_iiee_3.setVisible(true);lyr_departamento_4.setVisible(true);lyr_rvd_eje_5.setVisible(true);lyr_CUSCOlistado_iiee_6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_cuscolistado_iiee_1,lyr_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2,lyr_CUSCOlistado_iiee_3,lyr_departamento_4,lyr_rvd_eje_5,lyr_CUSCOlistado_iiee_6];
lyr_cuscolistado_iiee_1.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', 'hiper_viideo': 'hiper_viideo', 'hiper_text': 'hiper_text', 'hiper_imagen': 'hiper_imagen', });
lyr_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre del departamento', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', 'hiper_viideo': 'Video informativo', 'hiper_text': 'Informacion del departamento', 'hiper_imagen': 'Ubicación del departamento ', });
lyr_CUSCOlistado_iiee_3.set('fieldAliases', {'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_departamento_4.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_rvd_eje_5.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_CUSCOlistado_iiee_6.set('fieldAliases', {'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_cuscolistado_iiee_1.set('fieldImages', {'fid': '', 'Código Modular': '', 'Anexo': '', 'Nombre de SS.EE.': '', 'Ubigeo': '', 'Departamento': '', 'Provincia': '', 'Distrito': '', 'Código DRE/UGEL': '', 'DRE / UGEL': '', 'Centro Poblado': '', 'Código Centro Poblado': '', 'Código Local': '', 'Dirección': '', 'Nivel / Modalidad': '', 'Gestion / Dependencia': '', 'Altitud': '', 'Fuente de coordenadas': '', 'hiper_viideo': '', 'hiper_text': '', 'hiper_imagen': '', });
lyr_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2.set('fieldImages', {'fid': 'Hidden', 'Código Modular': 'TextEdit', 'Anexo': 'Hidden', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'Hidden', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'Hidden', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'Hidden', 'Código Centro Poblado': 'Hidden', 'Código Local': 'Hidden', 'Dirección': 'Hidden', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Altitud': 'Hidden', 'Fuente de coordenadas': 'Hidden', 'hiper_viideo': 'TextEdit', 'hiper_text': 'TextEdit', 'hiper_imagen': 'TextEdit', });
lyr_CUSCOlistado_iiee_3.set('fieldImages', {'Código Modular': '', 'Anexo': '', 'Nombre de SS.EE.': '', 'Ubigeo': '', 'Departamento': '', 'Provincia': '', 'Distrito': '', 'Código DRE/UGEL': '', 'DRE / UGEL': '', 'Centro Poblado': '', 'Código Centro Poblado': '', 'Código Local': '', 'Dirección': '', 'Nivel / Modalidad': '', 'Gestion / Dependencia': '', 'Altitud': '', 'Fuente de coordenadas': '', });
lyr_departamento_4.set('fieldImages', {'fid': '', 'NOMBDEP': '', 'COUNT': '', 'FIRST_IDDP': '', 'HECTARES': '', });
lyr_rvd_eje_5.set('fieldImages', {'fid': '', 'RODADURA': '', 'COD_DS11': '', 'COD_DS12': '', 'TRAY_DS12': '', 'TRAY_DS11': '', 'UBIGEO': '', 'DEP': '', 'PROV': '', 'COD_DEP': '', 'COD_PROV': '', 'LONG_KM': '', 'OBS': '', 'SENTIDO': '', 'BASE': '', 'DATA': '', 'FECHA_ACTU': '', 'FUENTE': '', 'COD_RODADU': '', 'NOMBDIST': '', 'CAPITAL': '', });
lyr_CUSCOlistado_iiee_6.set('fieldImages', {'Código Modular': '', 'Anexo': '', 'Nombre de SS.EE.': '', 'Ubigeo': '', 'Departamento': '', 'Provincia': '', 'Distrito': '', 'Código DRE/UGEL': '', 'DRE / UGEL': '', 'Centro Poblado': '', 'Código Centro Poblado': '', 'Código Local': '', 'Dirección': '', 'Nivel / Modalidad': '', 'Gestion / Dependencia': '', 'Altitud': '', 'Fuente de coordenadas': '', });
lyr_cuscolistado_iiee_1.set('fieldLabels', {'fid': 'no label', 'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', 'hiper_viideo': 'no label', 'hiper_text': 'no label', 'hiper_imagen': 'no label', });
lyr_Cusco_hipervinculoscuscolistado_iiee_hipervinculos_2.set('fieldLabels', {'Código Modular': 'no label', 'Nombre de SS.EE.': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'DRE / UGEL': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'hiper_viideo': 'no label', 'hiper_text': 'no label', 'hiper_imagen': 'no label', });
lyr_CUSCOlistado_iiee_3.set('fieldLabels', {'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_departamento_4.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', });
lyr_rvd_eje_5.set('fieldLabels', {'fid': 'no label', 'RODADURA': 'no label', 'COD_DS11': 'no label', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'no label', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'no label', 'COD_DEP': 'no label', 'COD_PROV': 'no label', 'LONG_KM': 'no label', 'OBS': 'no label', 'SENTIDO': 'no label', 'BASE': 'no label', 'DATA': 'no label', 'FECHA_ACTU': 'no label', 'FUENTE': 'no label', 'COD_RODADU': 'no label', 'NOMBDIST': 'no label', 'CAPITAL': 'no label', });
lyr_CUSCOlistado_iiee_6.set('fieldLabels', {'Código Modular': 'header label - always visible', 'Anexo': 'no label', 'Nombre de SS.EE.': 'header label - always visible', 'Ubigeo': 'no label', 'Departamento': 'header label - always visible', 'Provincia': 'header label - always visible', 'Distrito': 'header label - always visible', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'header label - always visible', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'header label - always visible', 'Gestion / Dependencia': 'header label - always visible', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_CUSCOlistado_iiee_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});