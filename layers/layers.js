var wms_layers = [];

var format_Desakamisemua_0 = new ol.format.GeoJSON();
var features_Desakamisemua_0 = format_Desakamisemua_0.readFeatures(json_Desakamisemua_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Desakamisemua_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Desakamisemua_0.addFeatures(features_Desakamisemua_0);
var lyr_Desakamisemua_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Desakamisemua_0, 
                style: style_Desakamisemua_0,
                popuplayertitle: 'Desakamisemua',
                interactive: true,
                title: '<img src="styles/legend/Desakamisemua_0.png" /> Desakamisemua'
            });
var format_all_coordinaate_1 = new ol.format.GeoJSON();
var features_all_coordinaate_1 = format_all_coordinaate_1.readFeatures(json_all_coordinaate_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_all_coordinaate_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_all_coordinaate_1.addFeatures(features_all_coordinaate_1);
var lyr_all_coordinaate_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_all_coordinaate_1, 
                style: style_all_coordinaate_1,
                popuplayertitle: 'all_coordinaate',
                interactive: true,
                title: '<img src="styles/legend/all_coordinaate_1.png" /> all_coordinaate'
            });
var format_foto_2 = new ol.format.GeoJSON();
var features_foto_2 = format_foto_2.readFeatures(json_foto_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_foto_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_foto_2.addFeatures(features_foto_2);
var lyr_foto_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_foto_2, 
                style: style_foto_2,
                popuplayertitle: 'foto',
                interactive: true,
                title: '<img src="styles/legend/foto_2.png" /> foto'
            });
var format_DesaSemua_3 = new ol.format.GeoJSON();
var features_DesaSemua_3 = format_DesaSemua_3.readFeatures(json_DesaSemua_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSemua_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSemua_3.addFeatures(features_DesaSemua_3);
var lyr_DesaSemua_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSemua_3, 
                style: style_DesaSemua_3,
                popuplayertitle: 'Desa Semua',
                interactive: true,
                title: '<img src="styles/legend/DesaSemua_3.png" /> Desa Semua'
            });

lyr_Desakamisemua_0.setVisible(true);lyr_all_coordinaate_1.setVisible(true);lyr_foto_2.setVisible(true);lyr_DesaSemua_3.setVisible(true);
var layersList = [lyr_Desakamisemua_0,lyr_all_coordinaate_1,lyr_foto_2,lyr_DesaSemua_3];
lyr_Desakamisemua_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_all_coordinaate_1.set('fieldAliases', {'NO': 'NO', 'EAST (E)': 'EAST (E)', 'SOUTH (S)': 'SOUTH (S)', 'NAMA TEMPAT': 'NAMA TEMPAT', 'KET': 'KET', });
lyr_foto_2.set('fieldAliases', {'NO': 'NO', 'EAST (E)': 'EAST (E)', 'SOUTH (S)': 'SOUTH (S)', 'NAMA TEMPA': 'NAMA TEMPA', 'KET': 'KET', 'foto': 'foto', });
lyr_DesaSemua_3.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_Desakamisemua_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_all_coordinaate_1.set('fieldImages', {'NO': 'Range', 'EAST (E)': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA TEMPAT': 'TextEdit', 'KET': 'TextEdit', });
lyr_foto_2.set('fieldImages', {'NO': 'TextEdit', 'EAST (E)': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA TEMPA': 'TextEdit', 'KET': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaSemua_3.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_Desakamisemua_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_all_coordinaate_1.set('fieldLabels', {'NO': 'no label', 'EAST (E)': 'no label', 'SOUTH (S)': 'no label', 'NAMA TEMPAT': 'no label', 'KET': 'no label', });
lyr_foto_2.set('fieldLabels', {'NO': 'no label', 'EAST (E)': 'no label', 'SOUTH (S)': 'no label', 'NAMA TEMPA': 'no label', 'KET': 'no label', 'foto': 'no label', });
lyr_DesaSemua_3.set('fieldLabels', {'id': 'inline label - always visible', 'nama': 'inline label - always visible', });
lyr_DesaSemua_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});