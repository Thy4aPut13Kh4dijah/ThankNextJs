import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { name, price, imageUrl } = req.body;

  try {
    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        imageUrl,
      },
    });

    res.status(201).json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Create product error" });
  }
}
