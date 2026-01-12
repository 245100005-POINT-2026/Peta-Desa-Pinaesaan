var wms_layers = [];

var format_DesaPinaesaan_0 = new ol.format.GeoJSON();
var features_DesaPinaesaan_0 = format_DesaPinaesaan_0.readFeatures(json_DesaPinaesaan_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaPinaesaan_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaPinaesaan_0.addFeatures(features_DesaPinaesaan_0);
var lyr_DesaPinaesaan_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaPinaesaan_0, 
                style: style_DesaPinaesaan_0,
                popuplayertitle: 'Desa Pinaesaan',
                interactive: true,
                title: '<img src="styles/legend/DesaPinaesaan_0.png" /> Desa Pinaesaan'
            });
var format_jalanDesaDesaPinaesaan_1 = new ol.format.GeoJSON();
var features_jalanDesaDesaPinaesaan_1 = format_jalanDesaDesaPinaesaan_1.readFeatures(json_jalanDesaDesaPinaesaan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalanDesaDesaPinaesaan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalanDesaDesaPinaesaan_1.addFeatures(features_jalanDesaDesaPinaesaan_1);
var lyr_jalanDesaDesaPinaesaan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalanDesaDesaPinaesaan_1, 
                style: style_jalanDesaDesaPinaesaan_1,
                popuplayertitle: 'jalan Desa Desa Pinaesaan',
                interactive: true,
                title: '<img src="styles/legend/jalanDesaDesaPinaesaan_1.png" /> jalan Desa Desa Pinaesaan'
            });
var format_GangDesaPinaesaan_2 = new ol.format.GeoJSON();
var features_GangDesaPinaesaan_2 = format_GangDesaPinaesaan_2.readFeatures(json_GangDesaPinaesaan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GangDesaPinaesaan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GangDesaPinaesaan_2.addFeatures(features_GangDesaPinaesaan_2);
var lyr_GangDesaPinaesaan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GangDesaPinaesaan_2, 
                style: style_GangDesaPinaesaan_2,
                popuplayertitle: 'Gang Desa Pinaesaan',
                interactive: true,
                title: '<img src="styles/legend/GangDesaPinaesaan_2.png" /> Gang Desa Pinaesaan'
            });
var format_BangunanDesaPinaesaan_3 = new ol.format.GeoJSON();
var features_BangunanDesaPinaesaan_3 = format_BangunanDesaPinaesaan_3.readFeatures(json_BangunanDesaPinaesaan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaPinaesaan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaPinaesaan_3.addFeatures(features_BangunanDesaPinaesaan_3);
var lyr_BangunanDesaPinaesaan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaPinaesaan_3, 
                style: style_BangunanDesaPinaesaan_3,
                popuplayertitle: 'Bangunan Desa Pinaesaan',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaPinaesaan_3.png" /> Bangunan Desa Pinaesaan'
            });
var format_KantorDesa_4 = new ol.format.GeoJSON();
var features_KantorDesa_4 = format_KantorDesa_4.readFeatures(json_KantorDesa_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KantorDesa_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KantorDesa_4.addFeatures(features_KantorDesa_4);
var lyr_KantorDesa_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KantorDesa_4, 
                style: style_KantorDesa_4,
                popuplayertitle: 'Kantor Desa',
                interactive: true,
                title: '<img src="styles/legend/KantorDesa_4.png" /> Kantor Desa'
            });

lyr_DesaPinaesaan_0.setVisible(true);lyr_jalanDesaDesaPinaesaan_1.setVisible(true);lyr_GangDesaPinaesaan_2.setVisible(true);lyr_BangunanDesaPinaesaan_3.setVisible(true);lyr_KantorDesa_4.setVisible(true);
var layersList = [lyr_DesaPinaesaan_0,lyr_jalanDesaDesaPinaesaan_1,lyr_GangDesaPinaesaan_2,lyr_BangunanDesaPinaesaan_3,lyr_KantorDesa_4];
lyr_DesaPinaesaan_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalanDesaDesaPinaesaan_1.set('fieldAliases', {'id': 'id', });
lyr_GangDesaPinaesaan_2.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_BangunanDesaPinaesaan_3.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'foto': 'foto', });
lyr_KantorDesa_4.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'foto': 'foto', });
lyr_DesaPinaesaan_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalanDesaDesaPinaesaan_1.set('fieldImages', {'id': 'TextEdit', });
lyr_GangDesaPinaesaan_2.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_BangunanDesaPinaesaan_3.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'foto': 'ExternalResource', });
lyr_KantorDesa_4.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaPinaesaan_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalanDesaDesaPinaesaan_1.set('fieldLabels', {'id': 'no label', });
lyr_GangDesaPinaesaan_2.set('fieldLabels', {'id': 'no label', 'nama': 'no label', });
lyr_BangunanDesaPinaesaan_3.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'foto': 'no label', });
lyr_KantorDesa_4.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'foto': 'no label', });
lyr_KantorDesa_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});