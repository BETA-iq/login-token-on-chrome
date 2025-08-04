(() => {
  const iframe = document.createElement("iframe");
  document.body.appendChild(iframe);
  const win = iframe.contentWindow;
  win.localStorage.setItem("token", JSON.stringify("Your token acc here"));
  setTimeout(() => {
    document.body.removeChild(iframe);
    location.reload();
  }, 2500);
})();
