import { fastify } from "fastify";

import { Block, Blockchain } from "./blockchain/index.js";
let chain = new Blockchain();

const app = fastify({ logger: true });
const port = 8000;

app.get("/", async function (_, res) {
  void res.send("<h1>दुनिया में आपका स्वागत है, भ्रूण</h1>");
});

app.get("/blocks", async function (_, res) {
  try {
    res.send(chain);
  } catch (error) {
    app.log.error(error);
  }
});

app.post("/block", async function (req, res) {
  try {
    chain.addNewBlock(new Block(await req.body));
    if (!chain.checkChainValidity()) {
      throw new Error("Unable to verify chain. Chain broken!");
    }
    res.send("Block added ✅");
  } catch (error) {
    app.log.error(error);
  }
});

app.listen(3000, () =>
  console.log(`Server listening at http://localhost:${port}`)
);
(async () => {
  try {
    await app.listen(port);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
})();
