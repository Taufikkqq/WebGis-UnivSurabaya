var wms_layers = [];


        var lyr_GoogleSatellit_0 = new ol.layer.Tile({
            'title': 'Google Satellit',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_PetaDasar_1 = new ol.layer.Tile({
            'title': 'Peta Dasar',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_Aksesibilitas_2 = new ol.format.GeoJSON();
var features_Aksesibilitas_2 = format_Aksesibilitas_2.readFeatures(json_Aksesibilitas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Aksesibilitas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aksesibilitas_2.addFeatures(features_Aksesibilitas_2);
var lyr_Aksesibilitas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Aksesibilitas_2,
maxResolution:70.0111653806549,
 minResolution:0.00028004466152261963,

                style: style_Aksesibilitas_2,
                popuplayertitle: 'Aksesibilitas',
                interactive: false,
    title: 'Aksesibilitas<br />\
    <img src="styles/legend/Aksesibilitas_2_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/Aksesibilitas_2_1.png" /> 2,4km (30 menit)<br />' });
var format_PTNdiSurabaya_3 = new ol.format.GeoJSON();
var features_PTNdiSurabaya_3 = format_PTNdiSurabaya_3.readFeatures(json_PTNdiSurabaya_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTNdiSurabaya_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNdiSurabaya_3.addFeatures(features_PTNdiSurabaya_3);
var lyr_PTNdiSurabaya_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNdiSurabaya_3, 
                style: style_PTNdiSurabaya_3,
                popuplayertitle: 'PTN di Surabaya',
                interactive: true,
    title: 'PTN di Surabaya<br />\
    <img src="styles/legend/PTNdiSurabaya_3_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNdiSurabaya_3_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNdiSurabaya_3_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNdiSurabaya_3_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNdiSurabaya_3_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNdiSurabaya_3_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNdiSurabaya_3_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNdiSurabaya_3_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNdiSurabaya_3_8.png" /> UPNV Jatim<br />' });

lyr_GoogleSatellit_0.setVisible(false);lyr_PetaDasar_1.setVisible(true);lyr_Aksesibilitas_2.setVisible(false);lyr_PTNdiSurabaya_3.setVisible(true);
var layersList = [lyr_GoogleSatellit_0,lyr_PetaDasar_1,lyr_Aksesibilitas_2,lyr_PTNdiSurabaya_3];
lyr_Aksesibilitas_2.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNdiSurabaya_3.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Ranking QS WUR': 'Ranking QS WUR', 'Tahun Berdiri': 'Tahun Berdiri', 'Fakultas': 'Fakultas', 'Foto': 'Foto', });
lyr_Aksesibilitas_2.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNdiSurabaya_3.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Ranking QS WUR': 'TextEdit', 'Tahun Berdiri': 'TextEdit', 'Fakultas': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_Aksesibilitas_2.set('fieldLabels', {'fid': 'hidden field', 'Access': 'hidden field', });
lyr_PTNdiSurabaya_3.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'inline label - always visible', 'Kampus': 'inline label - always visible', 'Ranking QS WUR': 'inline label - always visible', 'Tahun Berdiri': 'inline label - always visible', 'Fakultas': 'header label - always visible', 'Foto': 'no label', });
lyr_PTNdiSurabaya_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});