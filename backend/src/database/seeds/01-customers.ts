import { fakerPT_BR as faker } from "@faker-js/faker";
import type { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
  await knex("customers").del();

  const customers = Array.from({ length: 50 }).map(() => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    return {
      id: faker.string.uuid(),
      firstName,
      lastName,
      birthdate: faker.date.birthdate(),
      state: faker.location.state(),
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
    };
  });

  await knex("customers").insert(customers);
}
