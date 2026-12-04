const assert = require("node:assert/strict");
const http = require("node:http");
const { createServer } = require("../server");

describe("Local dApp server security", function () {
  let server;
  let port;

  before((done) => {
    server = createServer();
    server.listen(0, "127.0.0.1", () => {
      port = server.address().port;
      done();
    });
  });

  after((done) => server.close(done));

  function request(path, method = "GET") {
    return new Promise((resolve, reject) => {
      const req = http.request({ host: "127.0.0.1", port, path, method }, (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
      });
      req.on("error", reject);
      req.end();
    });
  }

  it("serves public files with nosniff and supports HEAD without a body", async function () {
    const get = await request("/");
    assert.equal(get.status, 200);
    assert.match(String(get.body), /ZBTC Production v2/);
    assert.equal(get.headers["x-content-type-options"], "nosniff");
    const head = await request("/", "HEAD");
    assert.equal(head.status, 200);
    assert.equal(head.body.length, 0);
  });

  it("rejects traversal, hidden files, parent-directory files and malformed encodings", async function () {
    for (const path of [
      "/../server.js",
      "/%2e%2e/server.js",
      "/%2e%2e%2f.env",
      "/.env",
      "/%ZZ",
    ]) {
      const response = await request(path);
      assert.equal(response.status, 404, path);
    }
  });

  it("only permits GET and HEAD", async function () {
    const response = await request("/", "POST");
    assert.equal(response.status, 405);
    assert.equal(response.headers.allow, "GET, HEAD");
  });
});
