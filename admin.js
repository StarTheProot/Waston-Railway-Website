async function publish() {
  const version = document.getElementById("version").value;
  const desc = document.getElementById("desc").value;

  const apiUrl = `https://api.github.com/repos/${CONFIG.github.username}/${CONFIG.github.repo}/contents/${CONFIG.files.release}`;

  const fileRes = await fetch(apiUrl, {
    headers: {
      Authorization: `Bearer ${CONFIG.github.token}`,
      Accept: "application/vnd.github+json",
    },
  });

  const fileData = await fileRes.json();

  const content = btoa(
    JSON.stringify(
      {
        version,
        desc,
      },
      null,
      2,
    ),
  );

  await fetch(apiUrl, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${CONFIG.github.token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: "Update release",
      content: content,
      sha: fileData.sha,
    }),
  });

  alert("Release published!");
}
