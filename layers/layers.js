var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_TutupanLahanFIX_1 = new ol.format.GeoJSON();
var features_TutupanLahanFIX_1 = format_TutupanLahanFIX_1.readFeatures(json_TutupanLahanFIX_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TutupanLahanFIX_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TutupanLahanFIX_1.addFeatures(features_TutupanLahanFIX_1);
var lyr_TutupanLahanFIX_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TutupanLahanFIX_1, 
                style: style_TutupanLahanFIX_1,
                popuplayertitle: 'TutupanLahanFIX',
                interactive: true,
    title: 'TutupanLahanFIX<br />\
    <img src="styles/legend/TutupanLahanFIX_1_0.png" /> Hutan<br />\
    <img src="styles/legend/TutupanLahanFIX_1_1.png" /> Hutan Rawa<br />\
    <img src="styles/legend/TutupanLahanFIX_1_2.png" /> Kebun<br />\
    <img src="styles/legend/TutupanLahanFIX_1_3.png" /> Ladang<br />\
    <img src="styles/legend/TutupanLahanFIX_1_4.png" /> Pasir<br />\
    <img src="styles/legend/TutupanLahanFIX_1_5.png" /> Permukiman<br />\
    <img src="styles/legend/TutupanLahanFIX_1_6.png" /> Sawah<br />\
    <img src="styles/legend/TutupanLahanFIX_1_7.png" /> Sawah Tadah Hujan<br />\
    <img src="styles/legend/TutupanLahanFIX_1_8.png" /> Sungai<br />\
    <img src="styles/legend/TutupanLahanFIX_1_9.png" /> Tanah Kosong<br />\
    <img src="styles/legend/TutupanLahanFIX_1_10.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_TutupanLahanFIX_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_TutupanLahanFIX_1];
lyr_TutupanLahanFIX_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Ttpn_Lahan': 'Ttpn_Lahan', 'Nilai_CP': 'Nilai_CP', });
lyr_TutupanLahanFIX_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Ttpn_Lahan': 'TextEdit', 'Nilai_CP': 'TextEdit', });
lyr_TutupanLahanFIX_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Ttpn_Lahan': 'no label', 'Nilai_CP': 'no label', });
lyr_TutupanLahanFIX_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});