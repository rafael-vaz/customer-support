import { fakerPT_BR as faker } from "@faker-js/faker";
import type { Knex } from "knex";

const status = [
  "confirmada",
  "pagamento confirmado",
  "em separação",
  "em trânsito",
  "entregue",
  "atrasada",
  "cancelado pelo usuário",
  "cancelado pelo vendedor",
];

export async function seed(knex: Knex): Promise<void> {
  await knex("purchases").del();

  const customers = await knex("customers").select("id");

  const purchases: any[] = [];

  for (const customer of customers) {
    purchases.push({
      id: faker.string.uuid(),
      customerId: customer.id,
      product: faker.commerce.productName(),
      price: faker.commerce.price(),
      date: faker.date.recent({ days: 10 }),
      status: faker.helpers.arrayElement(status),
    });
  }

  const extra = 100 - purchases.length;

  for (let i = 0; i < extra; i++) {
    const customer = faker.helpers.arrayElement(customers);

    purchases.push({
      id: faker.string.uuid(),
      customerId: customer.id,
      product: faker.commerce.productName(),
      price: faker.commerce.price(),
      date: faker.date.recent({ days: 10 }),
      status: faker.helpers.arrayElement(status),
    });
  }

  await knex("purchases").insert(purchases);
}
