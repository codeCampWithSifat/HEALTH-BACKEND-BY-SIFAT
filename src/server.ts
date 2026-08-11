import app from "./app";
import { envVars } from "./app/config/env";

const bootstrap = () => {
  try {
    app.listen(envVars.PORT, () => {
      console.log(
        `Server is running on By Sifat http://localhost:${envVars.PORT}`,
      );
    });
  } catch (error) {
    console.error("Server Bootstrap Error", error);
  }
};

bootstrap();
