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
var format_MarylandBoundaries_1 = new ol.format.GeoJSON();
var features_MarylandBoundaries_1 = format_MarylandBoundaries_1.readFeatures(json_MarylandBoundaries_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MarylandBoundaries_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MarylandBoundaries_1.addFeatures(features_MarylandBoundaries_1);
var lyr_MarylandBoundaries_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MarylandBoundaries_1, 
                style: style_MarylandBoundaries_1,
                popuplayertitle: 'Maryland Boundaries',
                interactive: true,
                title: '<img src="styles/legend/MarylandBoundaries_1.png" /> Maryland Boundaries'
            });
var format_CommunitiesWeServed_2 = new ol.format.GeoJSON();
var features_CommunitiesWeServed_2 = format_CommunitiesWeServed_2.readFeatures(json_CommunitiesWeServed_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CommunitiesWeServed_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CommunitiesWeServed_2.addFeatures(features_CommunitiesWeServed_2);
var lyr_CommunitiesWeServed_2 = new ol.layer.Heatmap({
                declutter: false,
                source:jsonSource_CommunitiesWeServed_2, 
                radius: 10 * 2,
                gradient: ['#fff5f0', '#fee0d2', '#fcbba1', '#fc9272', '#fb6a4a', '#ef3b2c', '#cb181d', '#a50f15', '#67000d'],
                blur: 15,
                shadow: 250,
                title: 'Communities We Served '
            });
var format_YouthCampSummer2026_3 = new ol.format.GeoJSON();
var features_YouthCampSummer2026_3 = format_YouthCampSummer2026_3.readFeatures(json_YouthCampSummer2026_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_YouthCampSummer2026_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_YouthCampSummer2026_3.addFeatures(features_YouthCampSummer2026_3);
var lyr_YouthCampSummer2026_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_YouthCampSummer2026_3, 
                style: style_YouthCampSummer2026_3,
                popuplayertitle: 'Youth Camp Summer 2026',
                interactive: true,
                title: '<img src="styles/legend/YouthCampSummer2026_3.png" /> Youth Camp Summer 2026'
            });
var format_YouthCampFall2025_4 = new ol.format.GeoJSON();
var features_YouthCampFall2025_4 = format_YouthCampFall2025_4.readFeatures(json_YouthCampFall2025_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_YouthCampFall2025_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_YouthCampFall2025_4.addFeatures(features_YouthCampFall2025_4);
var lyr_YouthCampFall2025_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_YouthCampFall2025_4, 
                style: style_YouthCampFall2025_4,
                popuplayertitle: 'Youth Camp Fall 2025',
                interactive: true,
                title: '<img src="styles/legend/YouthCampFall2025_4.png" /> Youth Camp Fall 2025'
            });
var format_YouthPrograms_5 = new ol.format.GeoJSON();
var features_YouthPrograms_5 = format_YouthPrograms_5.readFeatures(json_YouthPrograms_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_YouthPrograms_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_YouthPrograms_5.addFeatures(features_YouthPrograms_5);
var lyr_YouthPrograms_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_YouthPrograms_5, 
                style: style_YouthPrograms_5,
                popuplayertitle: 'Youth Programs',
                interactive: true,
                title: '<img src="styles/legend/YouthPrograms_5.png" /> Youth Programs'
            });
var format_LandscapingTraining_6 = new ol.format.GeoJSON();
var features_LandscapingTraining_6 = format_LandscapingTraining_6.readFeatures(json_LandscapingTraining_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LandscapingTraining_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LandscapingTraining_6.addFeatures(features_LandscapingTraining_6);
var lyr_LandscapingTraining_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LandscapingTraining_6, 
                style: style_LandscapingTraining_6,
                popuplayertitle: 'Landscaping Training',
                interactive: true,
                title: '<img src="styles/legend/LandscapingTraining_6.png" /> Landscaping Training'
            });
var format_StewardshipPrograms_7 = new ol.format.GeoJSON();
var features_StewardshipPrograms_7 = format_StewardshipPrograms_7.readFeatures(json_StewardshipPrograms_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_StewardshipPrograms_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StewardshipPrograms_7.addFeatures(features_StewardshipPrograms_7);
var lyr_StewardshipPrograms_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StewardshipPrograms_7, 
                style: style_StewardshipPrograms_7,
                popuplayertitle: 'Stewardship Programs',
                interactive: true,
                title: '<img src="styles/legend/StewardshipPrograms_7.png" /> Stewardship Programs'
            });
var group_Projects = new ol.layer.Group({
                                layers: [lyr_YouthPrograms_5,lyr_LandscapingTraining_6,lyr_StewardshipPrograms_7,],
                                fold: 'close',
                                title: 'Projects'});
var group_YouthCamps = new ol.layer.Group({
                                layers: [lyr_YouthCampSummer2026_3,lyr_YouthCampFall2025_4,],
                                fold: 'close',
                                title: 'Youth Camps'});

lyr_OpenStreetMap_0.setVisible(true);lyr_MarylandBoundaries_1.setVisible(false);lyr_CommunitiesWeServed_2.setVisible(false);lyr_YouthCampSummer2026_3.setVisible(false);lyr_YouthCampFall2025_4.setVisible(false);lyr_YouthPrograms_5.setVisible(true);lyr_LandscapingTraining_6.setVisible(true);lyr_StewardshipPrograms_7.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_MarylandBoundaries_1,lyr_CommunitiesWeServed_2,group_YouthCamps,group_Projects];
lyr_MarylandBoundaries_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'COUNTY': 'COUNTY', 'DISTRICT': 'DISTRICT', 'COUNTY_FIP': 'COUNTY_FIP', 'COUNTYNUM': 'COUNTYNUM', 'CREATION_D': 'CREATION_D', 'LAST_UPDAT': 'LAST_UPDAT', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_YouthCampSummer2026_3.set('fieldAliases', {'id': 'id', 'area': 'area', 'perimeter': 'perimeter', });
lyr_YouthCampFall2025_4.set('fieldAliases', {'id': 'id', 'area': 'area', 'perimeter': 'perimeter', });
lyr_YouthPrograms_5.set('fieldAliases', {'Identification Number': 'Identification Number', 'Project Name': 'Project Name', 'Program Area': 'Program Area', 'Service Area/County': 'Service Area/County', 'City': 'City', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Project Description': 'Project Description', 'Season': 'Season', 'Year': 'Year', 'Status': 'Status', 'Partners/Funder': 'Partners/Funder', 'Participants': 'Participants', 'Photo1': 'Photo1', 'Photo2': 'Photo2', 'Photo3': 'Photo3', 'Photo4': 'Photo4', 'Photo5': 'Photo5', 'Photo6': 'Photo6', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', });
lyr_LandscapingTraining_6.set('fieldAliases', {'Identification Number': 'Identification Number', 'Project Name': 'Project Name', 'Program Area': 'Program Area', 'Service Area/County': 'Service Area/County', 'City': 'City', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Project Description': 'Project Description', 'Season': 'Season', 'Year': 'Year', 'Status': 'Status', 'Partners/Funder': 'Partners/Funder', 'Participants': 'Participants', 'Photo1': 'Photo1', 'Photo2': 'Photo2', 'Photo3': 'Photo3', 'Photo4': 'Photo4', 'Photo5': 'Photo5', 'Photo6': 'Photo6', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', });
lyr_StewardshipPrograms_7.set('fieldAliases', {'Identification Number': 'Identification Number', 'Project Name': 'Project Name', 'Program Area': 'Program Area', 'Service Area/County': 'Service Area/County', 'City': 'City', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Project Description': 'Project Description', 'Season': 'Season', 'Year': 'Year', 'Status': 'Status', 'Partners/Funder': 'Partners/Funder', 'Participants': 'Participants', 'Photo1': 'Photo1', 'Photo2': 'Photo2', 'Photo3': 'Photo3', 'Photo4': 'Photo4', 'Photo5': 'Photo5', 'Photo6': 'Photo6', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', });
lyr_MarylandBoundaries_1.set('fieldImages', {'OBJECTID': 'Range', 'COUNTY': 'TextEdit', 'DISTRICT': 'TextEdit', 'COUNTY_FIP': 'Range', 'COUNTYNUM': 'Range', 'CREATION_D': 'DateTime', 'LAST_UPDAT': 'DateTime', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_YouthCampSummer2026_3.set('fieldImages', {'id': 'Range', 'area': 'TextEdit', 'perimeter': 'TextEdit', });
lyr_YouthCampFall2025_4.set('fieldImages', {'id': 'Range', 'area': 'TextEdit', 'perimeter': 'TextEdit', });
lyr_YouthPrograms_5.set('fieldImages', {'Identification Number': 'Range', 'Project Name': 'TextEdit', 'Program Area': 'TextEdit', 'Service Area/County': 'TextEdit', 'City': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Project Description': 'TextEdit', 'Season': 'TextEdit', 'Year': 'Range', 'Status': 'TextEdit', 'Partners/Funder': 'TextEdit', 'Participants': 'TextEdit', 'Photo1': 'TextEdit', 'Photo2': 'TextEdit', 'Photo3': 'TextEdit', 'Photo4': 'TextEdit', 'Photo5': 'TextEdit', 'Photo6': 'TextEdit', 'field_20': 'TextEdit', 'field_21': 'TextEdit', 'field_22': 'TextEdit', 'field_23': 'TextEdit', 'field_24': 'TextEdit', 'field_25': 'TextEdit', 'field_26': 'TextEdit', 'field_27': 'TextEdit', });
lyr_LandscapingTraining_6.set('fieldImages', {'Identification Number': 'Range', 'Project Name': 'TextEdit', 'Program Area': 'TextEdit', 'Service Area/County': 'TextEdit', 'City': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Project Description': 'TextEdit', 'Season': 'TextEdit', 'Year': 'Range', 'Status': 'TextEdit', 'Partners/Funder': 'TextEdit', 'Participants': 'TextEdit', 'Photo1': 'TextEdit', 'Photo2': 'TextEdit', 'Photo3': 'TextEdit', 'Photo4': 'TextEdit', 'Photo5': 'TextEdit', 'Photo6': 'TextEdit', 'field_20': 'TextEdit', 'field_21': 'TextEdit', 'field_22': 'TextEdit', 'field_23': 'TextEdit', 'field_24': 'TextEdit', 'field_25': 'TextEdit', 'field_26': 'TextEdit', 'field_27': 'TextEdit', });
lyr_StewardshipPrograms_7.set('fieldImages', {'Identification Number': 'Range', 'Project Name': 'TextEdit', 'Program Area': 'TextEdit', 'Service Area/County': 'TextEdit', 'City': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Project Description': 'TextEdit', 'Season': 'TextEdit', 'Year': 'Range', 'Status': 'TextEdit', 'Partners/Funder': 'TextEdit', 'Participants': 'TextEdit', 'Photo1': 'TextEdit', 'Photo2': 'TextEdit', 'Photo3': 'TextEdit', 'Photo4': 'TextEdit', 'Photo5': 'TextEdit', 'Photo6': 'TextEdit', 'field_20': 'TextEdit', 'field_21': 'TextEdit', 'field_22': 'TextEdit', 'field_23': 'TextEdit', 'field_24': 'TextEdit', 'field_25': 'TextEdit', 'field_26': 'TextEdit', 'field_27': 'TextEdit', });
lyr_MarylandBoundaries_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'COUNTY': 'inline label - visible with data', 'DISTRICT': 'hidden field', 'COUNTY_FIP': 'hidden field', 'COUNTYNUM': 'hidden field', 'CREATION_D': 'hidden field', 'LAST_UPDAT': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_YouthCampSummer2026_3.set('fieldLabels', {'id': 'hidden field', 'area': 'hidden field', 'perimeter': 'hidden field', });
lyr_YouthCampFall2025_4.set('fieldLabels', {'id': 'hidden field', 'area': 'hidden field', 'perimeter': 'hidden field', });
lyr_YouthPrograms_5.set('fieldLabels', {'Identification Number': 'hidden field', 'Project Name': 'no label', 'Program Area': 'inline label - visible with data', 'Service Area/County': 'inline label - visible with data', 'City': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'Project Description': 'inline label - visible with data', 'Season': 'inline label - visible with data', 'Year': 'inline label - visible with data', 'Status': 'inline label - visible with data', 'Partners/Funder': 'inline label - visible with data', 'Participants': 'inline label - visible with data', 'Photo1': 'no label', 'Photo2': 'no label', 'Photo3': 'no label', 'Photo4': 'no label', 'Photo5': 'no label', 'Photo6': 'no label', 'field_20': 'hidden field', 'field_21': 'hidden field', 'field_22': 'hidden field', 'field_23': 'hidden field', 'field_24': 'hidden field', 'field_25': 'hidden field', 'field_26': 'hidden field', 'field_27': 'hidden field', });
lyr_LandscapingTraining_6.set('fieldLabels', {'Identification Number': 'hidden field', 'Project Name': 'no label', 'Program Area': 'inline label - visible with data', 'Service Area/County': 'inline label - visible with data', 'City': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'Project Description': 'inline label - visible with data', 'Season': 'inline label - visible with data', 'Year': 'inline label - visible with data', 'Status': 'inline label - visible with data', 'Partners/Funder': 'inline label - visible with data', 'Participants': 'inline label - visible with data', 'Photo1': 'no label', 'Photo2': 'no label', 'Photo3': 'no label', 'Photo4': 'no label', 'Photo5': 'no label', 'Photo6': 'no label', 'field_20': 'hidden field', 'field_21': 'hidden field', 'field_22': 'hidden field', 'field_23': 'hidden field', 'field_24': 'hidden field', 'field_25': 'hidden field', 'field_26': 'hidden field', 'field_27': 'hidden field', });
lyr_StewardshipPrograms_7.set('fieldLabels', {'Identification Number': 'hidden field', 'Project Name': 'no label', 'Program Area': 'inline label - visible with data', 'Service Area/County': 'inline label - visible with data', 'City': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'Project Description': 'inline label - visible with data', 'Season': 'inline label - visible with data', 'Year': 'inline label - visible with data', 'Status': 'inline label - visible with data', 'Partners/Funder': 'inline label - visible with data', 'Participants': 'inline label - visible with data', 'Photo1': 'no label', 'Photo2': 'no label', 'Photo3': 'no label', 'Photo4': 'no label', 'Photo5': 'no label', 'Photo6': 'no label', 'field_20': 'hidden field', 'field_21': 'hidden field', 'field_22': 'hidden field', 'field_23': 'hidden field', 'field_24': 'hidden field', 'field_25': 'hidden field', 'field_26': 'hidden field', 'field_27': 'hidden field', });
lyr_StewardshipPrograms_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});