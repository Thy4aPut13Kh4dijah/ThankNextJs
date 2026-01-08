import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "DELETE") return res.status(405).end();

  const id = Number(req.query.id);

  await prisma.product.delete({
    where: { id },
  });

  res.status(200).json({ success: true });
}
