var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Metadataofsaltaffectedsoil_1 = new ol.format.GeoJSON();
var features_Metadataofsaltaffectedsoil_1 = format_Metadataofsaltaffectedsoil_1.readFeatures(json_Metadataofsaltaffectedsoil_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Metadataofsaltaffectedsoil_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Metadataofsaltaffectedsoil_1.addFeatures(features_Metadataofsaltaffectedsoil_1);
var lyr_Metadataofsaltaffectedsoil_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Metadataofsaltaffectedsoil_1, 
                style: style_Metadataofsaltaffectedsoil_1,
                popuplayertitle: 'Meta data of salt-affected soil',
                interactive: true,
                title: '<img src="styles/legend/Metadataofsaltaffectedsoil_1.png" /> Meta data of salt-affected soil'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Metadataofsaltaffectedsoil_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Metadataofsaltaffectedsoil_1];
lyr_Metadataofsaltaffectedsoil_1.set('fieldAliases', {'No': 'No', 'study': 'study', 'mark': 'mark', 'soil samlping year': 'soil samlping year', 'country': 'country', 'depth': 'depth', 'latitude': 'latitude', 'longtitude': 'longtitude', 'ECx (dS/m)': 'ECx (dS/m)', 'pH': 'pH', 'Volumertric water content (%)': 'Volumertric water content (%)', 'Reference': 'Reference', });
lyr_Metadataofsaltaffectedsoil_1.set('fieldImages', {'No': 'Range', 'study': 'TextEdit', 'mark': 'TextEdit', 'soil samlping year': 'TextEdit', 'country': 'TextEdit', 'depth': 'TextEdit', 'latitude': 'TextEdit', 'longtitude': 'TextEdit', 'ECx (dS/m)': 'TextEdit', 'pH': 'TextEdit', 'Volumertric water content (%)': 'TextEdit', 'Reference': 'TextEdit', });
lyr_Metadataofsaltaffectedsoil_1.set('fieldLabels', {'No': 'inline label - always visible', 'study': 'inline label - always visible', 'mark': 'inline label - always visible', 'soil samlping year': 'inline label - always visible', 'country': 'inline label - always visible', 'depth': 'inline label - always visible', 'latitude': 'inline label - always visible', 'longtitude': 'inline label - always visible', 'ECx (dS/m)': 'inline label - always visible', 'pH': 'inline label - always visible', 'Volumertric water content (%)': 'inline label - always visible', 'Reference': 'inline label - always visible', });
lyr_Metadataofsaltaffectedsoil_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});