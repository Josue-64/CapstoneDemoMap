/* qgis2web custom JavaScript. Loaded after the generated map scripts. */

(function () {
    // Grabs every layer on the map (uses layersList from layers.js, falls back to any lyr_ variable)
    var allLayers = Array.isArray(window.layersList)
        ? window.layersList.slice()
        : Object.keys(window)
            .filter(function (k) { return /^lyr_/.test(k); })
            .map(function (k) { return window[k]; });

    // OpenStreetMap credit (survives re-exports)
    lyr_OpenStreetMap_0.getSource().setAttributions(
        'Map data from <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    );

    // 1. Make the Youth Camp boundary 60% opaque so the map shows through
    //    (names must match the layer variables in layers.js)
    lyr_YouthCampFall2025_4.setOpacity(0.6);
    lyr_YouthCampSummer2026_3.setOpacity(0.6);
    lyr_MarylandBoundaries_1.setOpacity(0.6);

    // 2. Finds the heatmap layer (by type first, then by name as a backup)
    var heatmapLayer = allLayers.find(function (lyr) {
        if (!lyr) return false;
        if (typeof ol !== 'undefined' && ol.layer && ol.layer.Heatmap && lyr instanceof ol.layer.Heatmap) {
            return true;
        }
        var t = String(lyr.get('title') || '');
        return /heatmap|underserved|overburdend/i.test(t);
    });

    var heatmapWeight = 0.25;

    // Resizes the heatmap blobs as you zoom so it looks right at every level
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
        // Heatmap look: semi-transparent, soft pink-to-dark-red gradient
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

        // Re-run the zoom adjustment whenever the map zoom changes
        // (waits for the map to exist if it isn't ready yet)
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

    // 3. When several projects share one spot, the popup turns into a collapsible menu
    (function () {
        function groupOverlappingProjects() {
            var popupBox = document.getElementById('popup-content');
            // Skip if there's no popup or it's already been converted
            if (!popupBox || popupBox.querySelector('details')) return;

            // Each project in the popup is its own table
            var tables = Array.from(popupBox.querySelectorAll('table'));
            // Only one project? Leave the popup alone
            if (tables.length <= 1) return;

            // Build one collapsible card per project
            var cardsHTML = tables.map(function (table, i) {
                // Ignore empty rows
                var rows = Array.from(table.querySelectorAll('tr')).filter(function (tr) {
                    return tr.textContent.trim() !== '';
                });
                if (rows.length === 0) return '';

                var title = 'Project ' + (i + 1);

                // Look for a row labeled "Project Name"
                var labeledRowIdx = rows.findIndex(function (tr) {
                    return /Project Name/i.test(tr.textContent);
                });

                if (labeledRowIdx !== -1) {
                    // Labeled: pull the name out of that row to use as the card title
                    var td = rows[labeledRowIdx].querySelector('td:last-child') || rows[labeledRowIdx].querySelector('td');
                    if (td && td.textContent.trim() && !/^Project Name$/i.test(td.textContent.trim())) {
                        title = td.textContent.trim();
                    } else if (rows[labeledRowIdx + 1]) {
                        title = rows[labeledRowIdx + 1].textContent.trim();
                        rows.splice(labeledRowIdx + 1, 1);
                    }
                    rows.splice(labeledRowIdx, 1);
                } else {
                    // No label: the first row is the project name, so use it as the title
                    title = rows[0].textContent.trim();
                    rows.shift();
                }

                // Everything left over goes inside the card
                var innerHTML = rows.map(function (tr) { return tr.outerHTML; }).join('');

                return '<details style="margin-bottom:8px;padding:6px 4px;border-bottom:1px solid #e2e8f0;">' +
                       '<summary style="cursor:pointer;font-weight:700;color:#009245;padding-right:18px;">' + title + '</summary>' +
                       '<table style="margin-top:6px;"><tbody>' + innerHTML + '</tbody></table></details>';
            }).join('');

            // Swap the popup contents for the cards
            if (cardsHTML) {
                popupBox.innerHTML = cardsHTML;
            }
        }

        // Watch the page for changes so it runs each time a popup opens
        var observer = new MutationObserver(groupOverlappingProjects);
        observer.observe(document.body, { childList: true, subtree: true });
    })();
})();