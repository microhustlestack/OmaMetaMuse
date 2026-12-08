// Keep command output bounded and prevent rich-text resource loads in host tooltips.
function serviceState(value) {
  var state = String(value).trim();
  return /^(active|inactive|failed|activating|deactivating|reloading|maintenance|refreshing)$/.test(state)
    ? state : "unavailable";
}

function tooltip(value) {
  return String(value).slice(0, 512).replace(/&/g, "&amp;")
    .replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
