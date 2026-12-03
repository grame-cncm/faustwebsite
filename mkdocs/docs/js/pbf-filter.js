// "Powered by Faust": a permanent link next to every project heading, and a
// text filter over the project sections.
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
    sections.forEach(function (s) { s.text = s.nodes.map(function (n) { return n.textContent; }).join(' ').toLowerCase(); });
    input.addEventListener('input', function () {
        var q = input.value.trim().toLowerCase();
        sections.forEach(function (s) { s.match = !q || s.text.indexOf(q) >= 0; });
        sections.forEach(function (s) { if (s.level === 'H3' && s.children.length) s.match = s.match || s.children.some(function (c) { return c.match; }); });
        sections.forEach(function (s) {
            var show = s.match || (s.parent && s.parent.match && s.parent.text.indexOf(q) >= 0 && !s.parent.children.some(function (c) { return c.text.indexOf(q) >= 0; }));
            s.nodes.forEach(function (n) { n.classList.toggle('pbf-hidden', !show); });
        });
        h2s.forEach(function (h) {
            if (!h.items.length) return;
            var any = h.items.some(function (s) { return !s.nodes[0].classList.contains('pbf-hidden'); });
            [h.el].concat(h.desc).forEach(function (n) { n.classList.toggle('pbf-hidden', !any); });
        });
    });
})();
