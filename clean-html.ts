// Current browsers support ES6. Avoid Quarto's external compatibility request.
for (const entry of Deno.readDirSync("_site")) {
  if (!entry.isFile || !entry.name.endsWith(".html")) continue;
  const path = "_site/" + entry.name;
  const html = Deno.readTextFileSync(path);
  Deno.writeTextFileSync(path, html.replace(
    '<script src="https://cdnjs.cloudflare.com/polyfill/v3/polyfill.min.js?features=es6"></script>', ''
  ));
}
