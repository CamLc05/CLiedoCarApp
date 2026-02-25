import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CarsController } from './cars/cars.controller';
import { BrandsController } from './brands/brands.controller';
import { BrandsService } from './brands/brands.service';
import { CarsService } from './cars/cars.service';

@Module({
  imports: [],
  controllers: [AppController, CarsController, BrandsController],
  providers: [AppService, BrandsService, CarsService],
})
export class AppModule {}

// INYECCIÓN DE DEPENDENCIAS: Es un patrón de diseño que permite a una clase recibir sus dependencias de fuentes externas en lugar de crearlas internamente. Esto facilita la gestión de dependencias y mejora la modularidad y testabilidad del código. En NestJS, se utiliza el decorador @Injectable() para marcar una clase como inyectable, lo que permite que sus dependencias sean inyectadas automáticamente por el framework.

