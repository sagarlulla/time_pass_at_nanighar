// import Block from "./Block.js";
import Block from "./Block";
export default class Blockchain {
  constructor() {
    this.blockchain = [this.startGenesisBlock()];
  }
  startGenesisBlock() {
    return new Block({});
  }
  obtainLatestBlock() {
    return this.blockchain[this.blockchain.length - 1];
  }
  addNewBlock(newBlock) {
    newBlock.prevHash = this.obtainLatestBlock().hash;
    newBlock.hash = newBlock.computeHash();
    this.blockchain.push(newBlock);
  }
  checkChainValidity() {
    for (let index = 1; index < this.blockchain.length; index++) {
      const currBlock = this.blockchain[index];
      const prevBlock = this.blockchain[index - 1];

      if (currBlock.hash !== currBlock.computeHash()) {
        return false;
      }
      if (currBlock.prevHash !== prevBlock?.hash) {
        return false;
      }
    }
    return true;
  }
}
