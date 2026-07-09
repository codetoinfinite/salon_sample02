(function () {
  // const WA_NUMBER = "919210000942";
  const WA_NUMBER = "11234567890";

  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }
  function isPhone(v) {
    return /^[0-9+\-\s()]{8,16}$/.test(v.trim());
  }

  function validateField(field) {
    const input = field.querySelector("input, select, textarea");
    if (!input) return true;
    const val = input.value.trim();
    let ok = true;

    if (input.hasAttribute("required") && !val) ok = false;
    if (ok && val && input.type === "email" && !isEmail(val)) ok = false;
    if (ok && val && input.type === "tel" && !isPhone(val)) ok = false;
    if (ok && input.tagName === "SELECT" && input.hasAttribute("required") && !val) ok = false;

    field.classList.toggle("has-error", !ok);
    return ok;
  }

  function buildMessage(form) {
    const fields = form.querySelectorAll("input, select, textarea");
    const lines = ["*New enquiry — Salon Salon*", ""];
    fields.forEach((el) => {
      const label = el.getAttribute("name") || el.id;
      const val = el.value.trim();
      if (val) lines.push(`${label}: ${val}`);
    });
    return lines.join("\n");
  }

  function handleSubmit(e) {
    const form = e.target;
    e.preventDefault();

    const fields = [...form.querySelectorAll(".field")];
    let valid = true;
    fields.forEach((f) => {
      if (!validateField(f)) valid = false;
    });
    if (!valid) {
      const firstErr = form.querySelector(".field.has-error input, .field.has-error select, .field.has-error textarea");
      if (firstErr) firstErr.focus();
      return;
    }

    const text = encodeURIComponent(buildMessage(form));
    const url = `https://wa.me/${WA_NUMBER}?text=${text}`;

    form.classList.add("is-sent");
    window.open(url, "_blank", "noopener");
    setTimeout(() => {
      form.reset();
      form.classList.remove("is-sent");
    }, 4000);
  }

  document.querySelectorAll("[data-wa-form]").forEach((form) => {
    form.addEventListener("submit", handleSubmit);
    form.querySelectorAll(".field").forEach((field) => {
      const input = field.querySelector("input, select, textarea");
      if (!input) return;
      input.addEventListener("blur", () => {
        if (field.classList.contains("has-error")) validateField(field);
      });
      input.addEventListener("input", () => {
        if (field.classList.contains("has-error")) validateField(field);
      });
    });
  });
})();
