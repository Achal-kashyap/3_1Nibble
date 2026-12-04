/* ==========================================================================
   Scholarly — Notifications Script (notifications.js)
   ========================================================================== */

var notifFilter = 'all';

document.addEventListener('DOMContentLoaded', function () {
  Scholarly.renderWorkspaceSidebar('notifications');

  Scholarly.loadAppData(function () {
    renderNotifications();
  });

  var tabs = document.querySelectorAll('#notif-tabs button');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener('click', function () {
      for (var j = 0; j < tabs.length; j++) tabs[j].classList.remove('active');
      this.classList.add('active');
      notifFilter = this.getAttribute('data-f');
      renderNotifications();
    });
  }

  document.getElementById('notif-mark-all').addEventListener('click', function () {
    var list = Scholarly.getNotifications();
    for (var i = 0; i < list.length; i++) {
      list[i].read = true;
    }
    Scholarly.saveNotifications(list);
    renderNotifications();
    Scholarly.showToast('All notifications marked read.');
  });
});

function typeLabel(type) {
  if (type === 'deadline') return 'Deadline';
  if (type === 'match') return 'Match';
  if (type === 'readiness') return 'Readiness';
  return 'Update';
}

function renderNotifications() {
  var list = Scholarly.getNotifications();
  var mount = document.getElementById('notif-list');
  var empty = document.getElementById('notif-empty');
  var summary = document.getElementById('notif-summary');

  var unread = 0;
  var visible = [];
  for (var i = 0; i < list.length; i++) {
    if (!list[i].read) unread++;
    if (notifFilter === 'all') visible.push(list[i]);
    else if (notifFilter === 'unread' && !list[i].read) visible.push(list[i]);
    else if (list[i].type === notifFilter) visible.push(list[i]);
  }

  summary.textContent = unread + ' unread';

  if (visible.length === 0) {
    mount.hidden = true;
    empty.hidden = false;
    return;
  }

  mount.hidden = false;
  empty.hidden = true;
  mount.innerHTML = '';

  for (var j = 0; j < visible.length; j++) {
    var n = visible[j];
    var row = document.createElement('article');
    row.className = 'notif-item' + (n.read ? '' : ' is-unread');

    var body = document.createElement('div');
    body.className = 'notif-body';

    var meta = document.createElement('div');
    meta.className = 'notif-meta';
    var stateTag = document.createElement('strong');
    stateTag.textContent = n.read ? 'Read' : 'Unread';
    var sep1 = document.createElement('span');
    sep1.textContent = '·';
    var tp = document.createElement('span');
    tp.textContent = typeLabel(n.type);
    var sep2 = document.createElement('span');
    sep2.textContent = '·';
    var dt = document.createElement('span');
    dt.className = 'num';
    dt.textContent = Scholarly.formatDate(n.date);
    meta.appendChild(stateTag);
    meta.appendChild(sep1);
    meta.appendChild(tp);
    meta.appendChild(sep2);
    meta.appendChild(dt);

    var title = document.createElement('div');
    title.className = 'notif-title';
    title.textContent = n.title;

    var msg = document.createElement('p');
    msg.className = 'notif-msg';
    msg.textContent = n.message;

    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(msg);

    var actions = document.createElement('div');
    actions.className = 'notif-actions';

    if (n.scholarshipId) {
      var view = document.createElement('a');
      view.className = 'btn btn-secondary btn-sm';
      view.href = (n.type === 'readiness' ? 'readiness.html' : 'scholarship-details.html') + '?id=' + encodeURIComponent(n.scholarshipId);
      view.textContent = 'Open';
      actions.appendChild(view);
    }

    var toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn btn-ghost btn-sm';
    toggleBtn.textContent = n.read ? 'Mark unread' : 'Mark read';
    (function (idKey) {
      toggleBtn.addEventListener('click', function () {
        var cur = Scholarly.getNotifications();
        for (var idx = 0; idx < cur.length; idx++) {
          if (cur[idx].id === idKey) {
            cur[idx].read = !cur[idx].read;
            break;
          }
        }
        Scholarly.saveNotifications(cur);
        renderNotifications();
      });
    })(n.id);
    actions.appendChild(toggleBtn);

    row.appendChild(body);
    row.appendChild(actions);
    mount.appendChild(row);
  }
}
