import { env } from "./config/env";
import { initSocketServer } from "./realtime/socket";
import { connectMongo } from "./persistence/mongo/mongo.client";

async function bootstrap() {
  await connectMongo(env.mongoUri);
  initSocketServer(Number(env.port));
}

bootstrap();
