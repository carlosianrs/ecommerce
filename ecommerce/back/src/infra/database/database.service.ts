import { INestApplication, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaMssql } from '@prisma/adapter-mssql';
import { Prisma, PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  private readonly logger = new Logger(PrismaService.name);

  constructor ( ) {
    const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL })

    super({ log: ['error'], adapter });
  }
 
  async onModuleInit() {
    await this.$connect();
    this.logger.log('Database conectada com sucesso');
  }
  
  async enableShutdownHooks(app: INestApplication) {
    process.on('beforeExit', async () => {
      await this.$disconnect()
      await app.close()
    })
  }

  catchPrismaError<T>(error: Error, document: T) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        throw `Chave primária violada. Documento => \'${document}\'`;
      }
      if (error.code === 'P2025') {
        throw `Operação depende de um registro não encontrado. Documento => \'${document}\'`;
      }
    }
    if (error instanceof Prisma.PrismaClientValidationError) {
      throw `Erro de validação, por favor verifique o documento. Documento => \'${document}\'`;
    }
    throw error.message;
  }
}
