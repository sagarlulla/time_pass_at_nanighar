import { createHash } from "crypto";
export default class Block {
  constructor(data, prevHash = "") {
    this.timestamp = Date.now();
    this.data = data;
    this.prevHash = prevHash;
    this.hash = this.computeHash();
  }

  computeHash() {
    let strBlock = `${this.prevHash}${this.timestamp}${JSON.stringify(
      this.data
    )}`;
    return createHash("sha512").update(strBlock).digest("hex");
  }
}
