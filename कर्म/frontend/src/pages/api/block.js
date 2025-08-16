export default async function handler(req, res) {
    try {
        chain.addNewBlock(new Block(await req.body));
        if (!chain.checkChainValidity()) {
          throw new Error("Unable to verify chain. Chain broken!");
        }
        res.send("Block added ✅");
      } catch (error) {
        console.error(error);
      }
}