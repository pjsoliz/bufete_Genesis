/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AbogadosModule } from './abogados/abogados.module';

@Module({
  imports: [AbogadosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
