/* qgis2web custom JavaScript. Loaded after the generated map scripts. */

(function () {
    var allLayers = Array.isArray(window.layersList)
        ? window.layersList.slice()
        : Object.keys(window)
            .filter(function (k) { return /^lyr_/.test(k); })
            .map(function (k) { return window[k]; });

    allLayers.forEach(function (lyr) {
        if (!lyr || typeof lyr.get !== 'function') return;

        var aliases = lyr.get('fieldAliases') || {};
        var title = String(lyr.get('title') || '');

        // 1. County boundary layer (works regardless of export suffix)
        if ('county' in aliases || /county/i.test(title)) {
            lyr.set('title', 'Maryland County Boundaries');
            lyr.set('popuplayertitle', 'Maryland County Boundaries');
        }

        // 2. Project / Youth layers with Photo1-Photo6 or Project Name
        if ('Photo1' in aliases || 'Project Name' in aliases) {
            var imgs = Object.assign({}, lyr.get('fieldImages') || {});
            [
                'fid', 'id', 'area', 'perimeter',
                'Identification Number', 'Latitude', 'Longitude',
                'field_14', 'field_15', 'field_16',
                'Photo1', 'Photo2', 'Photo3', 'Photo4', 'Photo5', 'Photo6'
            ].forEach(function (field) {
                if (field in aliases || field in imgs) {
                    imgs[field] = 'Hidden';
                }
            });
            lyr.set('fieldImages', imgs);
        }
    });

    // This sets up the opacity for the Youth Camp layers, make sure the names match the layer variable names in layers.js
    lyr_YouthCampFall2025_3.setOpacity(0.6);
    lyr_YouthCampSummer2026_4.setOpacity(0.6);

    // 3. Heatmap layer (works regardless of export suffix or name)
    var heatmapLayer = allLayers.find(function (lyr) {
        if (!lyr) return false;
        if (typeof ol !== 'undefined' && ol.layer && ol.layer.Heatmap && lyr instanceof ol.layer.Heatmap) {
            return true;
        }
        var t = String(lyr.get('title') || '');
        return /heatmap|underserved|overburdend/i.test(t);
    });

    var heatmapWeight = 0.25;

    function applyHeatmapZoom() {
        if (!heatmapLayer || typeof window.map === 'undefined' || !window.map.getView) return;
        var zoom = window.map.getView().getZoom();
        if (typeof zoom !== 'number' || isNaN(zoom)) return;

        var radius = Math.max(10, Math.min(65, Math.pow(1.32, zoom) * 1.4));
        heatmapWeight = Math.max(0.18, Math.min(0.85, (zoom - 7) * 0.12));

        if (typeof heatmapLayer.setRadius === 'function') {
            heatmapLayer.setRadius(radius);
        }
        if (typeof heatmapLayer.setBlur === 'function') {
            heatmapLayer.setBlur(radius * 1.4);
        }
        if (typeof heatmapLayer.changed === 'function') {
            heatmapLayer.changed();
        }
    }

    if (heatmapLayer) {
        if (typeof heatmapLayer.setOpacity === 'function') {
            heatmapLayer.setOpacity(0.65);
        }
        if (typeof heatmapLayer.setGradient === 'function') {
            heatmapLayer.setGradient([
                'rgba(254, 224, 210, 0)',
                'rgba(254, 224, 210, 0.45)',
                '#fcbba1',
                '#fc9272',
                '#fb6a4a',
                '#ef3b2c',
                '#cb181d',
                '#99000d'
            ]);
        }
        if (typeof heatmapLayer.setWeight === 'function') {
            heatmapLayer.setWeight(function () {
                return heatmapWeight;
            });
        }

        var attachMapListener = function () {
            if (typeof window.map !== 'undefined' && window.map && window.map.getView) {
                window.map.getView().on('change:resolution', applyHeatmapZoom);
                applyHeatmapZoom();
                return true;
            }
            return false;
        };

        if (!attachMapListener()) {
            window.addEventListener('DOMContentLoaded', function () {
                if (!attachMapListener()) {
                    setTimeout(attachMapListener, 300);
                }
            });
        }
    }

    // 4. Collapsible <details> cards when multiple projects share a location
(function () {
    function groupOverlappingProjects() {
        var popupBox = document.getElementById('popup-content');
        if (!popupBox || popupBox.querySelector('details')) return;

        // Grab all feature tables inside the popup (works regardless of wrapper divs/uls)
        var tables = Array.from(popupBox.querySelectorAll('table'));
        if (tables.length <= 1) return;

        // Keep any layer title header if present, or build clean <details> cards per feature
        var cardsHTML = tables.map(function (table, i) {
            var rows = Array.from(table.querySelectorAll('tr')).filter(function (tr) {
                return tr.textContent.trim() !== '';
            });
            if (rows.length === 0) return '';

            var title = 'Project ' + (i + 1);

            // Case A: "Project Name" label is present
            var labeledRowIdx = rows.findIndex(function (tr) {
                return /Project Name/i.test(tr.textContent);
            });

            if (labeledRowIdx !== -1) {
                var td = rows[labeledRowIdx].querySelector('td:last-child') || rows[labeledRowIdx].querySelector('td');
                if (td && td.textContent.trim() && !/^Project Name$/i.test(td.textContent.trim())) {
                    title = td.textContent.trim();
                } else if (rows[labeledRowIdx + 1]) {
                    title = rows[labeledRowIdx + 1].textContent.trim();
                    rows.splice(labeledRowIdx + 1, 1);
                }
                rows.splice(labeledRowIdx, 1);
            } else {
                // Case B: "no label" is used — first non-empty row is the title
                title = rows[0].textContent.trim();
                rows.shift();
            }

            var innerHTML = rows.map(function (tr) { return tr.outerHTML; }).join('');

            return '<details style="margin-bottom:8px;padding:6px 4px;border-bottom:1px solid #e2e8f0;">' +
                   '<summary style="cursor:pointer;font-weight:700;color:#009245;padding-right:18px;">' + title + '</summary>' +
                   '<table style="margin-top:6px;"><tbody>' + innerHTML + '</tbody></table></details>';
        }).join('');

        if (cardsHTML) {
            popupBox.innerHTML = cardsHTML;
        }
    }

    var observer = new MutationObserver(groupOverlappingProjects);
    observer.observe(document.body, { childList: true, subtree: true });
})();
})();