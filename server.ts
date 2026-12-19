import "dotenv/config";
import express from "express";
import { paymentMiddleware, x402ResourceServer } from "@x402/express";
import { HTTPFacilitatorClient } from "@x402/core/server";
import { ExactSvmScheme } from "@x402/svm/exact/server";

const DEVNET = "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1";
const SELLER_ADDRESS = process.env.SELLER_ADDRESS!;

const facilitator = new HTTPFacilitatorClient({
  url: "https://x402.org/facilitator",
});

const app = express();

app.use(
  paymentMiddleware(
    {
      "GET /summarize": {
        accepts: [
          {
            scheme: "exact",
            price: "$0.001",
            network: DEVNET,
            payTo: SELLER_ADDRESS,
          },
        ],
        description: "Summarize a URL",
        mimeType: "application/json",
      },
    },
    new x402ResourceServer(facilitator).register(DEVNET, new ExactSvmScheme()),
  ),
);

app.get("/summarize", (req, res) => {
  res.json({ url: req.query.url, summary: "Ini dummy." });
});

app.listen(4021, () => console.log("Server jalan di http://localhost:4021"));
