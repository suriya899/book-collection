import dotenv from "dotenv";

//เตรียมหน้าการทำงาน Auth

import express from "express";
// import dotenv from "dotenv";

//ต่อ route เข้ากับ app.js
import routes from "./routes/routes.js";


// bookRoutes เข้า app.js
import bookRoutes from "./routes/bookRoutes.js";

// swagger
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";


dotenv.config();

const app = express();
app.use(express.json());



// health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

//ทุก route ใน routes.js จะถูกครอบด้วย /api 
app.use("/api", routes);

//ทุก routes ใน bookRoutes จะถูกครอบด้วย /api
app.use("/api/books", bookRoutes);

// swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
