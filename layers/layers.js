var wms_layers = [];


        var lyr_ESRIGraydark_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (dark)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_2 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Waterways_3 = new ol.format.GeoJSON();
var features_Waterways_3 = format_Waterways_3.readFeatures(json_Waterways_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Waterways_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Waterways_3.addFeatures(features_Waterways_3);
var lyr_Waterways_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Waterways_3, 
                style: style_Waterways_3,
                popuplayertitle: 'Waterways',
                interactive: false,
                title: '<img src="styles/legend/Waterways_3.png" /> Waterways'
            });
var format_MunicipalityofAsuncion_4 = new ol.format.GeoJSON();
var features_MunicipalityofAsuncion_4 = format_MunicipalityofAsuncion_4.readFeatures(json_MunicipalityofAsuncion_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MunicipalityofAsuncion_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MunicipalityofAsuncion_4.addFeatures(features_MunicipalityofAsuncion_4);
var lyr_MunicipalityofAsuncion_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MunicipalityofAsuncion_4, 
                style: style_MunicipalityofAsuncion_4,
                popuplayertitle: 'Municipality of Asuncion',
                interactive: true,
                title: '<img src="styles/legend/MunicipalityofAsuncion_4.png" /> Municipality of Asuncion'
            });
var format_Barangay_5 = new ol.format.GeoJSON();
var features_Barangay_5 = format_Barangay_5.readFeatures(json_Barangay_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Barangay_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Barangay_5.addFeatures(features_Barangay_5);
var lyr_Barangay_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Barangay_5, 
                style: style_Barangay_5,
                popuplayertitle: 'Barangay',
                interactive: true,
                title: '<img src="styles/legend/Barangay_5.png" /> Barangay'
            });
var format_RiceproductionandFloodsusceptibilityAnalysis_6 = new ol.format.GeoJSON();
var features_RiceproductionandFloodsusceptibilityAnalysis_6 = format_RiceproductionandFloodsusceptibilityAnalysis_6.readFeatures(json_RiceproductionandFloodsusceptibilityAnalysis_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RiceproductionandFloodsusceptibilityAnalysis_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RiceproductionandFloodsusceptibilityAnalysis_6.addFeatures(features_RiceproductionandFloodsusceptibilityAnalysis_6);
var lyr_RiceproductionandFloodsusceptibilityAnalysis_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RiceproductionandFloodsusceptibilityAnalysis_6, 
                style: style_RiceproductionandFloodsusceptibilityAnalysis_6,
                popuplayertitle: 'Rice production and Flood susceptibility Analysis',
                interactive: true,
    title: 'Rice production and Flood susceptibility Analysis<br />\
    <img src="styles/legend/RiceproductionandFloodsusceptibilityAnalysis_6_0.png" /> Very High Flood Susceptibility<br />\
    <img src="styles/legend/RiceproductionandFloodsusceptibilityAnalysis_6_1.png" /> High Flood Susceptibility<br />\
    <img src="styles/legend/RiceproductionandFloodsusceptibilityAnalysis_6_2.png" /> Moderate Flood Susceptibility<br />\
    <img src="styles/legend/RiceproductionandFloodsusceptibilityAnalysis_6_3.png" /> Low Flood Susceptibility<br />\
    <img src="styles/legend/RiceproductionandFloodsusceptibilityAnalysis_6_4.png" /> Not Applicable<br />' });
var format_Riceproductionarea_7 = new ol.format.GeoJSON();
var features_Riceproductionarea_7 = format_Riceproductionarea_7.readFeatures(json_Riceproductionarea_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Riceproductionarea_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Riceproductionarea_7.addFeatures(features_Riceproductionarea_7);
var lyr_Riceproductionarea_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Riceproductionarea_7, 
                style: style_Riceproductionarea_7,
                popuplayertitle: 'Rice production area',
                interactive: false,
                title: '<img src="styles/legend/Riceproductionarea_7.png" /> Rice production area'
            });

lyr_ESRIGraydark_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(false);lyr_OSMStandard_2.setVisible(false);lyr_Waterways_3.setVisible(true);lyr_MunicipalityofAsuncion_4.setVisible(false);lyr_Barangay_5.setVisible(false);lyr_RiceproductionandFloodsusceptibilityAnalysis_6.setVisible(false);lyr_Riceproductionarea_7.setVisible(true);
var layersList = [lyr_ESRIGraydark_0,lyr_GoogleHybrid_1,lyr_OSMStandard_2,lyr_Waterways_3,lyr_MunicipalityofAsuncion_4,lyr_Barangay_5,lyr_RiceproductionandFloodsusceptibilityAnalysis_6,lyr_Riceproductionarea_7];
lyr_Waterways_3.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'type': 'type', 'width': 'width', });
lyr_MunicipalityofAsuncion_4.set('fieldAliases', {'ID': 'ID', 'Municipali': 'Municipali', 'Area_has': 'Area_has', });
lyr_Barangay_5.set('fieldAliases', {'ID': 'ID', 'BARANGAY': 'BARANGAY', 'Yield': 'Yield', });
lyr_RiceproductionandFloodsusceptibilityAnalysis_6.set('fieldAliases', {'FloodSusc': 'FloodSusc', 'SUSC': 'SUSC', 'BARANGAY': 'BARANGAY', 'Area': 'Area', });
lyr_Riceproductionarea_7.set('fieldAliases', {'DN': 'DN', });
lyr_Waterways_3.set('fieldImages', {'osm_id': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', 'width': 'Range', });
lyr_MunicipalityofAsuncion_4.set('fieldImages', {'ID': 'TextEdit', 'Municipali': 'TextEdit', 'Area_has': 'TextEdit', });
lyr_Barangay_5.set('fieldImages', {'ID': 'TextEdit', 'BARANGAY': 'TextEdit', 'Yield': 'TextEdit', });
lyr_RiceproductionandFloodsusceptibilityAnalysis_6.set('fieldImages', {'FloodSusc': 'TextEdit', 'SUSC': 'TextEdit', 'BARANGAY': 'TextEdit', 'Area': 'TextEdit', });
lyr_Riceproductionarea_7.set('fieldImages', {'DN': 'Range', });
lyr_Waterways_3.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'type': 'no label', 'width': 'no label', });
lyr_MunicipalityofAsuncion_4.set('fieldLabels', {'ID': 'hidden field', 'Municipali': 'inline label - visible with data', 'Area_has': 'inline label - visible with data', });
lyr_Barangay_5.set('fieldLabels', {'ID': 'hidden field', 'BARANGAY': 'inline label - visible with data', 'Yield': 'inline label - visible with data', });
lyr_RiceproductionandFloodsusceptibilityAnalysis_6.set('fieldLabels', {'FloodSusc': 'inline label - visible with data', 'SUSC': 'hidden field', 'BARANGAY': 'inline label - visible with data', 'Area': 'inline label - visible with data', });
lyr_Riceproductionarea_7.set('fieldLabels', {'DN': 'no label', });
lyr_Riceproductionarea_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});