import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const id = Number(req.query.id);
  const { name, price, imageUrl } = req.body;

  const product = await prisma.product.update({
    where: { id },
    data: {
      name,
      price: Number(price),
      imageUrl,
    },
  });

  res.status(200).json(product);
}
