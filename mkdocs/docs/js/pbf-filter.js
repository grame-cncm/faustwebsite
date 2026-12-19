// "Powered by Faust": a permanent link next to every project heading, a
// text filter over the project sections and a "Commercial only" button.
(function () {
    var input = document.getElementById('pbf-filter');
    var mapEl = document.getElementById('map');
    if (!input || !mapEl) return;
    var root = mapEl.parentNode;
    var kids = Array.prototype.slice.call(root.children);
    var start = kids.indexOf(mapEl);
    // Permanent links: the heading itself links to the project's site, so a
    // small "#" after it gives the URL of the project on this page.
    kids.slice(start + 1).forEach(function (h) {
        if ((h.tagName !== 'H3' && h.tagName !== 'H4') || !h.id) return;
        var a = document.createElement('a');
        a.className = 'pbf-anchor';
        a.href = '#' + h.id;
        a.title = 'Link to this project';
        a.setAttribute('aria-label', 'Link to this project');
        a.textContent = '#';
        h.appendChild(a);
    });
    // Build sections: each h3/h4 with the nodes that follow it up to the next heading.
    var sections = [], h2s = [], cur = null, curH2 = null;
    for (var i = start + 1; i < kids.length; i++) {
        var n = kids[i];
        if (n.tagName === 'H2') { curH2 = { el: n, items: [], desc: [] }; h2s.push(curH2); cur = null; continue; }
        if (n.tagName === 'H3' || n.tagName === 'H4') {
            cur = { el: n, nodes: [n], level: n.tagName, h2: curH2, children: [] };
            if (n.tagName === 'H4' && sections.length) {
                for (var j = sections.length - 1; j >= 0; j--) if (sections[j].level === 'H3') { sections[j].children.push(cur); cur.parent = sections[j]; break; }
            }
            sections.push(cur); if (curH2) curH2.items.push(cur); continue;
        }
        if (cur) cur.nodes.push(n); else if (curH2) curH2.desc.push(n);
    }
    sections.forEach(function (s) {
        s.text = s.nodes.map(function (n) { return n.textContent; }).join(' ').toLowerCase();
        s.commercial = s.nodes.some(function (n) {
            return Array.prototype.some.call(n.querySelectorAll('.badge-success'), function (b) { return b.textContent.trim() === 'Commercial'; });
        });
    });
    // A project of a group is commercial when it carries the badge or when
    // the paragraph of its group does.
    function isCommercial(s) { return s.commercial || !!(s.parent && s.parent.commercial); }
    // "Commercial only" button: keeps the projects that carry the badge,
    // together with the text filter.
    var button = document.getElementById('pbf-commercial');
    var leaves = sections.filter(function (s) { return !s.children.length; });
    if (button) {
        var count = button.querySelector('.pbf-count');
        if (count) count.textContent = leaves.filter(isCommercial).length;
    }
    function commercialOnly() { return !!button && button.getAttribute('aria-pressed') === 'true'; }
    function apply() {
        var q = input.value.trim().toLowerCase();
        var com = commercialOnly();
        sections.forEach(function (s) { s.textMatch = !q || s.text.indexOf(q) >= 0; });
        sections.forEach(function (s) {
            if (s.children.length) return;
            var p = s.parent;
            // A query that matches the paragraph of a group, and none of its
            // projects, shows the whole group.
            var byGroup = p && p.textMatch && q && !p.children.some(function (c) { return c.textMatch; });
            s.show = (!com || isCommercial(s)) && (s.textMatch || !!byGroup);
        });
        sections.forEach(function (s) { if (s.children.length) s.show = s.children.some(function (c) { return c.show; }); });
        sections.forEach(function (s) {
            s.nodes.forEach(function (n) { n.classList.toggle('pbf-hidden', !s.show); });
            s.el.classList.toggle('pbf-commercial', com && s.show && isCommercial(s));
        });
        h2s.forEach(function (h) {
            // A section without projects (Archive) has nothing commercial.
            var any = h.items.length ? h.items.some(function (s) { return s.show; }) : !com;
            [h.el].concat(h.desc).forEach(function (n) { n.classList.toggle('pbf-hidden', !any); });
        });
    }
    input.addEventListener('input', apply);
    if (button) {
        button.addEventListener('click', function () {
            var on = !commercialOnly();
            button.setAttribute('aria-pressed', on ? 'true' : 'false');
            button.classList.toggle('active', on);
            // Keep the choice in the URL (?commercial), so the list can be shared.
            if (window.history && history.replaceState) {
                var url = new URL(window.location.href);
                if (on) url.searchParams.set('commercial', ''); else url.searchParams.delete('commercial');
                history.replaceState(null, '', url.pathname + url.search.replace('commercial=', 'commercial') + url.hash);
            }
            apply();
            // The list starts below the Featured cards and the map: go to it.
            if (on && scroll) {
                var first = h2s.filter(function (h) { return !h.el.classList.contains('pbf-hidden'); })[0];
                if (first) first.el.scrollIntoView({ behavior: 'smooth' });
            }
        });
        // Opened with ?commercial: turn the button on, without scrolling the page.
        var scroll = false;
        if (new URLSearchParams(window.location.search).has('commercial')) button.click();
        scroll = true;
    }
})();
