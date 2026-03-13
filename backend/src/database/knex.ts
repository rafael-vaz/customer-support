import knex from "knex";

import config from "../../knexfile.ts";

const knexConfig = knex(config);

export default knexConfig;
