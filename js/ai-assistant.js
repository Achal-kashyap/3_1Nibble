/* ==========================================================================
   Scholarly — AI Scholarship Assistant Demo Script (ai-assistant.js)
   NOTE: Strictly a local Demo Interface. NO AI API is connected.
   ========================================================================== */

var aiScholarships = [];
var aiDocuments = [];

document.addEventListener('DOMContentLoaded', function () {
  Scholarly.renderWorkspaceSidebar('ai-assistant');

  Scholarly.loadAppData(function (data) {
    aiScholarships = data.scholarships;
    aiDocuments = data.documents;
    showWelcomeMessage();
  });

  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-input');
  var clearBtn = document.getElementById('chat-clear-btn');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    handleDemoQuestion(text);
  });

  var sugButtons = document.querySelectorAll('.suggestion-btn');
  for (var i = 0; i < sugButtons.length; i++) {
    sugButtons[i].addEventListener('click', function () {
      var q = this.getAttribute('data-q');
      if (q) handleDemoQuestion(q);
    });
  }

  clearBtn.addEventListener('click', function () {
    document.getElementById('chat-messages').innerHTML = '';
    showWelcomeMessage();
  });
});

function showWelcomeMessage() {
  appendMessage(
    'assistant',
    'Welcome to the AI Assistant preview. No external AI model or API is connected in this version.\n\nSelect a suggested question below to see a clearly labelled demo response generated from your local browser profile and sample JSON rules.',
    'Demo Interface · Local Summary'
  );
}

function handleDemoQuestion(question) {
  appendMessage('user', question, '');

  var typingRow = appendTypingIndicator();
  setTimeout(function () {
    if (typingRow && typingRow.parentNode) {
      typingRow.parentNode.removeChild(typingRow);
    }
    var reply = buildLocalDemoReply(question);
    appendMessage('assistant', reply, 'Demo Response · Not a live AI API');
  }, 480);
}

function buildLocalDemoReply(question) {
  var lower = question.toLowerCase();
  var profile = Scholarly.getProfile();
  var docsState = Scholarly.getDocsState();

  var matchNames = [];
  var verifyNames = [];
  var failNotes = [];

  for (var i = 0; i < aiScholarships.length; i++) {
    var sch = aiScholarships[i];
    var ev = Scholarly.evaluateScholarship(sch, profile);
    var cleanName = sch.name.replace(' (Sample)', '');
    if (ev.overallKey === 'match') {
      matchNames.push('• ' + cleanName + ' (' + sch.amountLabel + ')');
    } else if (ev.overallKey === 'verify') {
      verifyNames.push('• ' + cleanName + ' (' + ev.verifyCount + ' check pending)');
    } else {
      var reasons = [];
      for (var c = 0; c < ev.conditions.length; c++) {
        if (ev.conditions[c].status === 'not-met') {
          reasons.push(ev.conditions[c].label.toLowerCase());
        }
      }
      failNotes.push('• ' + cleanName + ' — failed: ' + reasons.join(', '));
    }
  }

  if (lower.indexOf('match') !== -1) {
    var out = 'Based on your local rules check (' + (profile.course || 'course unset') + ', ' + (profile.state || 'state unset') + '):\n\n';
    out += 'Potential Match (' + matchNames.length + '):\n' + (matchNames.length ? matchNames.join('\n') : '• None yet') + '\n\n';
    out += 'Needs Verification (' + verifyNames.length + '):\n' + (verifyNames.length ? verifyNames.join('\n') : '• None') + '\n\n';
    out += 'Open Matching Results or Why You Match for full rule-by-rule details.';
    return out;
  }

  if (lower.indexOf('not eligible') !== -1 || lower.indexOf('why') !== -1) {
    var txt = 'Schemes currently marked Not Eligible in your local sample check (' + failNotes.length + '):\n\n';
    txt += failNotes.length ? failNotes.slice(0, 5).join('\n') : '• All sample schemes currently pass hard conditions.';
    txt += '\n\nVisit the Why You Match page to inspect every individual condition.';
    return txt;
  }

  if (lower.indexOf('document') !== -1 || lower.indexOf('missing') !== -1) {
    var missing = [];
    for (var d = 0; d < aiDocuments.length; d++) {
      if (!docsState[aiDocuments[d].id]) {
        missing.push('• ' + aiDocuments[d].name + ' (' + aiDocuments[d].category + ')');
      }
    }
    var docMsg = 'Documents currently unchecked in your local checklist (' + missing.length + '):\n\n';
    docMsg += missing.length ? missing.join('\n') : '• All master documents are marked available.';
    docMsg += '\n\nUpdate availability anytime on the Document Checklist page.';
    return docMsg;
  }

  if (lower.indexOf('prepare') !== -1 || lower.indexOf('before applying') !== -1) {
    return (
      'General preparation checklist (local demo guide):\n\n' +
      '1. Confirm your Student Profile marks, state, and annual income are accurate.\n' +
      '2. Verify annual income certificate validity for the current financial year.\n' +
      '3. For DBT-linked government schemes, check Aadhaar-bank seeding directly with your bank or official NPCI mapper.\n' +
      '4. Ensure spelling of your name matches across marksheets and photo ID.\n\n' +
      'Note: Readiness helps preparation and never guarantees approval or payment.'
    );
  }

  return (
    'Inactive AI integration placeholder: your question ("' +
    question +
    '") cannot be answered by a live model yet.\n\n' +
    'Try one of the 4 suggested buttons above for an instant rule-based summary from your LocalStorage data, or open the Why You Match and Readiness Center pages.'
  );
}

function appendMessage(role, text, tagText) {
  var mount = document.getElementById('chat-messages');
  var row = document.createElement('div');
  row.className = 'msg-row ' + (role === 'user' ? 'is-user' : 'is-assistant');

  var avatar = document.createElement('div');
  avatar.className = 'msg-avatar';
  avatar.textContent = role === 'user' ? Scholarly.getInitials(Scholarly.getProfile().fullName) : 'AI';

  var bubble = document.createElement('div');
  bubble.className = 'msg-bubble';

  if (tagText) {
    var tag = document.createElement('span');
    tag.className = 'msg-tag';
    tag.textContent = tagText;
    bubble.appendChild(tag);
  }

  var bodyNode = document.createTextNode(text);
  bubble.appendChild(bodyNode);

  row.appendChild(avatar);
  row.appendChild(bubble);
  mount.appendChild(row);
  mount.scrollTop = mount.scrollHeight;
  return row;
}

function appendTypingIndicator() {
  var mount = document.getElementById('chat-messages');
  var row = document.createElement('div');
  row.className = 'msg-row is-assistant';
  row.innerHTML =
    '<div class="msg-avatar">AI</div>' +
    '<div class="msg-bubble"><span class="typing-dots"><span></span><span></span><span></span></span></div>';
  mount.appendChild(row);
  mount.scrollTop = mount.scrollHeight;
  return row;
}
