var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_country_1 = new ol.format.GeoJSON();
var features_country_1 = format_country_1.readFeatures(json_country_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_country_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_country_1.addFeatures(features_country_1);
var lyr_country_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_country_1, 
                style: style_country_1,
                popuplayertitle: 'country',
                interactive: true,
                title: '<img src="styles/legend/country_1.png" /> country'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_country_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_country_1];
lyr_country_1.set('fieldAliases', {'No': 'No', 'study': 'study', 'mark': 'mark', 'year': 'year', 'country': 'country', 'depth': 'depth', 'latitude': 'latitude', 'longtitude': 'longtitude', 'ECx (dS/m)': 'ECx (dS/m)', 'pH': 'pH', 'Volumertric water content': 'Volumertric water content', });
lyr_country_1.set('fieldImages', {'No': 'Range', 'study': 'TextEdit', 'mark': 'TextEdit', 'year': 'TextEdit', 'country': 'TextEdit', 'depth': 'TextEdit', 'latitude': 'TextEdit', 'longtitude': 'TextEdit', 'ECx (dS/m)': 'TextEdit', 'pH': 'TextEdit', 'Volumertric water content': 'TextEdit', });
lyr_country_1.set('fieldLabels', {'No': 'inline label - always visible', 'study': 'inline label - always visible', 'mark': 'inline label - always visible', 'year': 'inline label - always visible', 'country': 'inline label - always visible', 'depth': 'inline label - always visible', 'latitude': 'inline label - always visible', 'longtitude': 'inline label - visible with data', 'ECx (dS/m)': 'inline label - always visible', 'pH': 'inline label - always visible', 'Volumertric water content': 'inline label - always visible', });
lyr_country_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});