var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'Open Street Map',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_MarylandCounty_1 = new ol.format.GeoJSON();
var features_MarylandCounty_1 = format_MarylandCounty_1.readFeatures(json_MarylandCounty_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MarylandCounty_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MarylandCounty_1.addFeatures(features_MarylandCounty_1);
var lyr_MarylandCounty_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MarylandCounty_1, 
                style: style_MarylandCounty_1,
                popuplayertitle: 'Maryland County',
                interactive: true,
                title: '<img src="styles/legend/MarylandCounty_1.png" /> Maryland County'
            });
var format_UnderservedCommunities_2 = new ol.format.GeoJSON();
var features_UnderservedCommunities_2 = format_UnderservedCommunities_2.readFeatures(json_UnderservedCommunities_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UnderservedCommunities_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UnderservedCommunities_2.addFeatures(features_UnderservedCommunities_2);

var heatmapWeight = 0.25;

var lyr_UnderservedCommunities_2 = new ol.layer.Heatmap({
                declutter: false,
                source: jsonSource_UnderservedCommunities_2, 
                radius: 14,
                blur: 20,
                opacity: 0.65,
                shadow: 0,
                gradient: [
                    'rgba(254, 224, 210, 0)',
                    'rgba(254, 224, 210, 0.45)',
                    '#fcbba1',
                    '#fc9272',
                    '#fb6a4a',
                    '#ef3b2c',
                    '#cb181d',
                    '#99000d'
                ],
                weight: function(feature) { return heatmapWeight; },
                title: 'Underserved Communities'
            });
var format_EcoLatinosProject_3 = new ol.format.GeoJSON();
var features_EcoLatinosProject_3 = format_EcoLatinosProject_3.readFeatures(json_EcoLatinosProject_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EcoLatinosProject_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EcoLatinosProject_3.addFeatures(features_EcoLatinosProject_3);
var lyr_EcoLatinosProject_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EcoLatinosProject_3, 
                style: style_EcoLatinosProject_3,
                popuplayertitle: 'EcoLatinos Project',
                interactive: true,
                title: '<img src="styles/legend/EcoLatinosProject_3.png" /> EcoLatinos Project'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_MarylandCounty_1.setVisible(true);lyr_UnderservedCommunities_2.setVisible(true);lyr_EcoLatinosProject_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_MarylandCounty_1,lyr_UnderservedCommunities_2,lyr_EcoLatinosProject_3];
lyr_MarylandCounty_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'county': 'county', 'district': 'district', 'county_fip': 'county_fip', 'countynum': 'countynum', 'creation_d': 'creation_d', 'last_updat': 'last_updat', 'shape_Length': 'shape_Length', 'shape_Area': 'shape_Area', });
lyr_EcoLatinosProject_3.set('fieldAliases', {'fid': 'fid', 'Identification Number': 'Identification Number', 'Project Name': 'Project Name', 'Program Area': 'Program Area', 'Service Area/County': 'Service Area/County', 'City': 'City', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Project Description': 'Project Description', 'Season': 'Season', 'Year': 'Year', 'Status': 'Status', 'Partners/Funder': 'Partners/Funder', 'Participants': 'Participants', 'field_14': 'field_14', 'field_15': 'field_15', 'field_16': 'field_16', });
lyr_MarylandCounty_1.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'county': 'TextEdit', 'district': 'Hidden', 'county_fip': 'Hidden', 'countynum': 'Hidden', 'creation_d': 'Hidden', 'last_updat': 'Hidden', 'shape_Length': 'Hidden', 'shape_Area': 'Hidden', });
lyr_EcoLatinosProject_3.set('fieldImages', {'fid': 'Hidden', 'Identification Number': 'Hidden', 'Project Name': 'TextEdit', 'Program Area': 'TextEdit', 'Service Area/County': 'TextEdit', 'City': 'TextEdit', 'Latitude': 'Hidden', 'Longitude': 'Hidden', 'Project Description': 'TextEdit', 'Season': 'TextEdit', 'Year': 'Range', 'Status': 'TextEdit', 'Partners/Funder': 'TextEdit', 'Participants': 'TextEdit', 'field_14': 'Hidden', 'field_15': 'Hidden', 'field_16': 'Hidden', });
lyr_MarylandCounty_1.set('fieldLabels', {'county': 'no label', });
lyr_EcoLatinosProject_3.set('fieldLabels', {'Project Name': 'inline label - visible with data', 'Program Area': 'inline label - visible with data', 'Service Area/County': 'inline label - visible with data', 'City': 'inline label - visible with data', 'Project Description': 'inline label - visible with data', 'Season': 'inline label - visible with data', 'Year': 'inline label - visible with data', 'Status': 'inline label - visible with data', 'Partners/Funder': 'inline label - visible with data', 'Participants': 'inline label - visible with data', });
lyr_EcoLatinosProject_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});