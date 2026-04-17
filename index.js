async function loadRelease() {
  const url = `https://raw.githubusercontent.com/${CONFIG.github.username}/${CONFIG.github.repo}/${CONFIG.github.branch}/${CONFIG.files.release}`;

  const res = await fetch(url);
  const data = await res.json();

  document.getElementById("release-version").innerText = data.version;
  document.getElementById("release-desc").innerText = data.desc;
  document.getElementById("date-released").innerText =
    "Date Released: " + data.datereleased;
}

document.addEventListener("DOMContentLoaded", loadRelease);
