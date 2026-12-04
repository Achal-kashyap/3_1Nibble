/* ==========================================================================
   Scholarly — Document Checklist Script (documents.js)
   ========================================================================== */

var docSchemes = [];
var docCatalog = [];

document.addEventListener('DOMContentLoaded', function () {
  Scholarly.renderWorkspaceSidebar('documents');
  var reqId = Scholarly.getQueryParam('id');

  Scholarly.loadAppData(function (data) {
    docSchemes = data.scholarships;
    docCatalog = data.documents;

    var select = document.getElementById('doc-scheme-select');
    select.innerHTML = '';

    var allOpt = document.createElement('option');
    allOpt.value = 'all';
    allOpt.textContent = 'All master documents (' + docCatalog.length + ')';
    select.appendChild(allOpt);

    for (var i = 0; i < docSchemes.length; i++) {
      var opt = document.createElement('option');
      opt.value = docSchemes[i].id;
      opt.textContent = docSchemes[i].name.replace(' (Sample)', '');
      select.appendChild(opt);
    }

    if (reqId) {
      select.value = reqId;
    }

    renderChecklist(select.value);

    select.addEventListener('change', function () {
      renderChecklist(this.value);
    });
  });
});

function renderChecklist(selectedId) {
  var mount = document.getElementById('doc-checklist-mount');
  var docsState = Scholarly.getDocsState();
  var items = [];
  var heading = 'All master documents';

  if (selectedId === 'all') {
    items = docCatalog;
    document.getElementById('doc-readiness-link').href = 'readiness.html';
  } else {
    var sch = Scholarly.findScholarshipById(docSchemes, selectedId);
    if (sch) {
      heading = sch.name.replace(' (Sample)', '');
      document.getElementById('doc-readiness-link').href = 'readiness.html?id=' + encodeURIComponent(sch.id);
      for (var i = 0; i < sch.documents.length; i++) {
        var found = Scholarly.findDocumentById(docCatalog, sch.documents[i]);
        if (found) items.push(found);
      }
    }
  }

  var doneCount = 0;
  for (var c = 0; c < items.length; c++) {
    if (docsState[items[c].id]) doneCount++;
  }
  var pct = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 100;

  document.getElementById('dp-title').textContent = heading;
  document.getElementById('dp-sub').textContent = doneCount + ' of ' + items.length + ' marked ready';
  document.getElementById('dp-pct').textContent = pct + '%';

  var bar = document.getElementById('dp-bar');
  bar.style.width = pct + '%';
  bar.className = 'progress-fill' + (pct === 100 ? '' : (pct >= 60 ? ' is-warning' : ' is-error'));

  mount.innerHTML = '';
  for (var j = 0; j < items.length; j++) {
    var doc = items[j];
    var isDone = !!docsState[doc.id];

    var row = document.createElement('label');
    row.className = 'doc-item' + (isDone ? ' is-done' : '');

    var left = document.createElement('div');
    left.className = 'doc-item-left';

    var cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = isDone;
    (function (idKey) {
      cb.addEventListener('change', function () {
        var cur = Scholarly.getDocsState();
        cur[idKey] = this.checked;
        Scholarly.saveDocsState(cur);
        renderChecklist(selectedId);
        Scholarly.showToast(this.checked ? 'Marked document ready.' : 'Marked document pending.');
      });
    })(doc.id);

    var body = document.createElement('div');
    var nameEl = document.createElement('div');
    nameEl.className = 'doc-item-name';
    nameEl.textContent = doc.name;
    var metaEl = document.createElement('div');
    metaEl.className = 'doc-item-meta';
    metaEl.textContent = doc.category + ' · ' + doc.validity;

    body.appendChild(nameEl);
    body.appendChild(metaEl);

    left.appendChild(cb);
    left.appendChild(body);

    row.appendChild(left);
    row.appendChild(Scholarly.createStatusElement(isDone ? 'meets' : 'needs-verification', isDone ? 'Ready' : 'Missing'));
    mount.appendChild(row);
  }
}
