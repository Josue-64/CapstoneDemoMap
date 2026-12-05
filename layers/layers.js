var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'Open Street Map',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: 'Map data from <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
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
var format_UnderdeservedCommunities_2 = new ol.format.GeoJSON();
var features_UnderdeservedCommunities_2 = format_UnderdeservedCommunities_2.readFeatures(json_UnderdeservedCommunities_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UnderdeservedCommunities_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UnderdeservedCommunities_2.addFeatures(features_UnderdeservedCommunities_2);
var lyr_UnderdeservedCommunities_2 = new ol.layer.Heatmap({
                declutter: false,
                source:jsonSource_UnderdeservedCommunities_2, 
                radius: 10 * 2,
                gradient: ['#fff5f0', '#fee0d2', '#fcbba1', '#fc9272', '#fb6a4a', '#ef3b2c', '#cb181d', '#a50f15', '#67000d'],
                blur: 15,
                shadow: 250,
                title: 'Underdeserved Communities'
            });
var format_YouthCampFall2025_3 = new ol.format.GeoJSON();
var features_YouthCampFall2025_3 = format_YouthCampFall2025_3.readFeatures(json_YouthCampFall2025_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_YouthCampFall2025_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_YouthCampFall2025_3.addFeatures(features_YouthCampFall2025_3);
var lyr_YouthCampFall2025_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_YouthCampFall2025_3, 
                style: style_YouthCampFall2025_3,
                popuplayertitle: 'Youth Camp Fall 2025',
                interactive: true,
                title: '<img src="styles/legend/YouthCampFall2025_3.png" /> Youth Camp Fall 2025'
            });
var format_YouthCampSummer2026_4 = new ol.format.GeoJSON();
var features_YouthCampSummer2026_4 = format_YouthCampSummer2026_4.readFeatures(json_YouthCampSummer2026_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_YouthCampSummer2026_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_YouthCampSummer2026_4.addFeatures(features_YouthCampSummer2026_4);
var lyr_YouthCampSummer2026_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_YouthCampSummer2026_4, 
                style: style_YouthCampSummer2026_4,
                popuplayertitle: 'Youth Camp Summer 2026',
                interactive: true,
                title: '<img src="styles/legend/YouthCampSummer2026_4.png" /> Youth Camp Summer 2026'
            });
var format_Projects_5 = new ol.format.GeoJSON();
var features_Projects_5 = format_Projects_5.readFeatures(json_Projects_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Projects_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Projects_5.addFeatures(features_Projects_5);
var lyr_Projects_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Projects_5, 
                style: style_Projects_5,
                popuplayertitle: 'Projects',
                interactive: true,
                title: '<img src="styles/legend/Projects_5.png" /> Projects'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_MarylandCounty_1.setVisible(false);lyr_UnderdeservedCommunities_2.setVisible(false);lyr_YouthCampFall2025_3.setVisible(false);lyr_YouthCampSummer2026_4.setVisible(false);lyr_Projects_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_MarylandCounty_1,lyr_UnderdeservedCommunities_2,lyr_YouthCampFall2025_3,lyr_YouthCampSummer2026_4,lyr_Projects_5];
lyr_MarylandCounty_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'county': 'county', 'district': 'district', 'county_fip': 'county_fip', 'countynum': 'countynum', 'creation_d': 'creation_d', 'last_updat': 'last_updat', 'shape_Length': 'shape_Length', 'shape_Area': 'shape_Area', });
lyr_YouthCampFall2025_3.set('fieldAliases', {'id': 'id', 'area': 'area', 'perimeter': 'perimeter', });
lyr_YouthCampSummer2026_4.set('fieldAliases', {'id': 'id', 'area': 'area', 'perimeter': 'perimeter', });
lyr_Projects_5.set('fieldAliases', {'Identification Number': 'Identification Number', 'Project Name': 'Project Name', 'Program Area': 'Program Area', 'Service Area/County': 'Service Area/County', 'City': 'City', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Project Description': 'Project Description', 'Season': 'Season', 'Year': 'Year', 'Status': 'Status', 'Partners/Funder': 'Partners/Funder', 'Participants': 'Participants', 'Photo1': 'Photo1', 'Photo2': 'Photo2', 'Photo3': 'Photo3', 'Photo4': 'Photo4', 'Photo5': 'Photo5', 'Photo6': 'Photo6', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', });
lyr_MarylandCounty_1.set('fieldImages', {'OBJECTID': 'Range', 'county': 'TextEdit', 'district': 'TextEdit', 'county_fip': 'Range', 'countynum': 'Range', 'creation_d': 'DateTime', 'last_updat': 'DateTime', 'shape_Length': 'TextEdit', 'shape_Area': 'TextEdit', });
lyr_YouthCampFall2025_3.set('fieldImages', {'id': 'Range', 'area': 'TextEdit', 'perimeter': 'TextEdit', });
lyr_YouthCampSummer2026_4.set('fieldImages', {'id': 'Range', 'area': 'TextEdit', 'perimeter': 'TextEdit', });
lyr_Projects_5.set('fieldImages', {'Identification Number': 'Range', 'Project Name': 'TextEdit', 'Program Area': 'TextEdit', 'Service Area/County': 'TextEdit', 'City': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Project Description': 'TextEdit', 'Season': 'TextEdit', 'Year': 'Range', 'Status': 'TextEdit', 'Partners/Funder': 'TextEdit', 'Participants': 'TextEdit', 'Photo1': 'TextEdit', 'Photo2': 'TextEdit', 'Photo3': 'TextEdit', 'Photo4': 'TextEdit', 'Photo5': 'TextEdit', 'Photo6': 'TextEdit', 'field_20': 'TextEdit', 'field_21': 'TextEdit', 'field_22': 'TextEdit', 'field_23': 'TextEdit', 'field_24': 'TextEdit', 'field_25': 'TextEdit', 'field_26': 'TextEdit', 'field_27': 'TextEdit', });
lyr_MarylandCounty_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'county': 'no label', 'district': 'hidden field', 'county_fip': 'hidden field', 'countynum': 'hidden field', 'creation_d': 'hidden field', 'last_updat': 'hidden field', 'shape_Length': 'hidden field', 'shape_Area': 'hidden field', });
lyr_YouthCampFall2025_3.set('fieldLabels', {'id': 'hidden field', 'area': 'hidden field', 'perimeter': 'hidden field', });
lyr_YouthCampSummer2026_4.set('fieldLabels', {'id': 'hidden field', 'area': 'hidden field', 'perimeter': 'hidden field', });
lyr_Projects_5.set('fieldLabels', {'Identification Number': 'hidden field', 'Project Name': 'no label', 'Program Area': 'inline label - visible with data', 'Service Area/County': 'inline label - visible with data', 'City': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'Project Description': 'inline label - visible with data', 'Season': 'inline label - visible with data', 'Year': 'inline label - visible with data', 'Status': 'inline label - visible with data', 'Partners/Funder': 'inline label - visible with data', 'Participants': 'inline label - visible with data', 'Photo1': 'no label', 'Photo2': 'no label', 'Photo3': 'no label', 'Photo4': 'no label', 'Photo5': 'no label', 'Photo6': 'no label', 'field_20': 'hidden field', 'field_21': 'hidden field', 'field_22': 'hidden field', 'field_23': 'hidden field', 'field_24': 'hidden field', 'field_25': 'hidden field', 'field_26': 'hidden field', 'field_27': 'hidden field', });
lyr_Projects_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});