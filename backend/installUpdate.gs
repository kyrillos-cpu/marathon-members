function installUpdate() {
  var src = UrlFetchApp.fetch('https://raw.githubusercontent.com/kyrillos-cpu/marathon-members/main/backend/Code.gs?t=' + Date.now()).getContentText();
  var code = src.replace("const ADMIN_CODE = 'CHANGE-ME'", "const ADMIN_CODE = '" + ADMIN_CODE + "'");
  var id = ScriptApp.getScriptId(), base = 'https://script.googleapis.com/v1/projects/' + id;
  var H = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() };
  function call(m, p, b) { var r = UrlFetchApp.fetch(base + p, { method: m, headers: H, contentType: 'application/json', payload: b ? JSON.stringify(b) : undefined, muteHttpExceptions: true });
    if (r.getResponseCode() >= 300) throw new Error(r.getContentText().slice(0, 300)); return JSON.parse(r.getContentText() || '{}'); }
  var cur = call('get', '/content');
  cur.files.forEach(function (f) { if (f.type === 'SERVER_JS' && f.source.indexOf('const ADMIN_CODE') >= 0) f.source = code; });
  call('put', '/content', { files: cur.files });
  var ver = call('post', '/versions', { description: 'Self-update setup' });
  (call('get', '/deployments').deployments || []).forEach(function (d) {
    if (d.deploymentConfig.versionNumber) call('put', '/deployments/' + d.deploymentId, { deploymentConfig: { scriptId: id, versionNumber: ver.versionNumber, manifestFileName: 'appsscript', description: 'Self-update setup' } });
  });
  Logger.log('DONE ✓ version ' + ver.versionNumber);
}
