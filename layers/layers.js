var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_sampling_points_1 = new ol.format.GeoJSON();
var features_sampling_points_1 = format_sampling_points_1.readFeatures(json_sampling_points_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sampling_points_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sampling_points_1.addFeatures(features_sampling_points_1);
var lyr_sampling_points_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sampling_points_1, 
                style: style_sampling_points_1,
                popuplayertitle: 'sampling_points',
                interactive: true,
                title: '<img src="styles/legend/sampling_points_1.png" /> sampling_points'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_sampling_points_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_sampling_points_1];
lyr_sampling_points_1.set('fieldAliases', {'ID': 'ID', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Soil_pH': 'Soil_pH', 'EC': 'EC', });
lyr_sampling_points_1.set('fieldImages', {'ID': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Soil_pH': 'TextEdit', 'EC': 'TextEdit', });
lyr_sampling_points_1.set('fieldLabels', {'ID': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Soil_pH': 'no label', 'EC': 'no label', });
lyr_sampling_points_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});