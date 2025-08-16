// import { App } from "@tinyhttp/app";
// import { logger } from "@tinyhttp/logger";

// const app = new App()
// app.use(logger())

// app.get("/", (_, res)=>void res.send("<h1>Hello World</h1>"))
// app.listen(3000);

import Block from "./Block.mjs";
import Blockchain from "./Blockchain.mjs";

let a = new Block({ from: "sagar", to: "ladla" });
let b = new Block({ from: "neha", to: "ladla" });

let chain = new Blockchain();
chain.addNewBlock(a);
chain.addNewBlock(b);

console.log(chain);
console.log(`Validity: ${chain.checkChainValidity()}`);
