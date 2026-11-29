import { createD1Store, handleForm, json } from "./forms.mjs";
import { wwwRedirect } from "./redirect.mjs";

export default {
  async fetch(request, env) {
    const redirected = wwwRedirect(request);
    if (redirected) return redirected;

    const url = new URL(request.url);
    if (url.pathname === "/api/forms") {
      if (!env.TALKAPH_DB) {
        return json({ ok: false, error: "Form storage is not set up yet." }, 503);
      }
      return handleForm(request, createD1Store(env.TALKAPH_DB));
    }

    return env.ASSETS.fetch(request);
  },
};
