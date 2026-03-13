import express from "express";
import { routes } from "./routes/index.ts";
import { errorHandling } from "./middlewares/error-handling.ts";
import "dotenv/config";

const PORT = process.env.PORT;
const app = express();

app.use(express.json());
app.use(routes);
app.use(errorHandling);
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
