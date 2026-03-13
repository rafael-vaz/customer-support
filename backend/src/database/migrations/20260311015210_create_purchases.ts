import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("purchases", (table) => {
    table.uuid("id").primary();
    table
      .uuid("customerId")
      .notNullable()
      .references("id")
      .inTable("customers")
      .onDelete("CASCADE");
    table.string("product").notNullable();
    table.decimal("price", 10, 2).notNullable();
    table.date("date").notNullable();
    table.string("status").notNullable();
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("purchases");
}
