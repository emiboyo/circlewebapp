import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  databaseAvailable = true;

  async onModuleInit() {
    try {
      await this.$connect();
      this.databaseAvailable = true;
    } catch (error) {
      this.databaseAvailable = false;
      if (process.env.NODE_ENV === "production" || process.env.REQUIRE_DATABASE === "true") {
        throw error;
      }
      console.warn("Prisma database connection failed. API is running in local fallback mode.");
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
