import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error load product" });
  }
}
