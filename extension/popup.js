(async () => {
  "use strict";

  const inputs = [...document.querySelectorAll("input[data-key]")];
  const options = document.getElementById("options");

  function render(settings) {
    for (const input of inputs) input.checked = Boolean(settings[input.dataset.key]);
    options.classList.toggle("off", !settings.enabled);
  }

  render(await NoShorts.load());

  for (const input of inputs) {
    input.addEventListener("change", async () => {
      await NoShorts.save({ [input.dataset.key]: input.checked });
      render(await NoShorts.load());
    });
  }
})();
