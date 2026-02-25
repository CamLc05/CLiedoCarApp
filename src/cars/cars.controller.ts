import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CarsService } from './cars.service';
import { UppercasepipePipe } from 'src/cores/pipes/uppercasepipe/uppercasepipe.service';
import type { Car, CreateCar } from 'src/cores/models/car.entity';

@Controller('cars')
export class CarsController {

    // inyeccion de dependencias, el cars controller no puede crearse si el service
    // readonly no puede modificar el valor de carsService, solo se puede asignar en el constructor
    constructor(private readonly carsService: CarsService){

    }

    @Get()
    findAllCars(){
        return this.carsService.getAllCars();
    }

    @Get(':id')
    getCarById(@Param('id', ParseIntPipe) id: number){
        return this.carsService.getCarById(id);
    }

    @Post()
    createCar(@Body() body: CreateCar){
        const result = this.carsService.createCar(body);
        return result;
    }

    @Patch(':id')
    updateCar(@Param('id', ParseIntPipe) id: number, @Body() body: CreateCar){
        const result = this.carsService.updateCar(id, body);
        return result;
    }

    @Delete(':id')
    deleteCar(@Param('id', ParseIntPipe) id: number){
        const result = this.carsService.deleteCar(id);
        return result;
    }
}
