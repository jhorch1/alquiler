import { Controller, Post, Body, Get, Param } from "@nestjs/common";
import { AlquilerService } from "./alquiler.service";
import { CreateAlquilerDto } from "src/common/create-alquiler.dto";


@Controller("alquileres")
export class AlquilerController {
    constructor(private readonly alquilerService: AlquilerService) {}

    @Post()
    async create(@Body() createAlquilerDto: CreateAlquilerDto) {
        return this.alquilerService.create(createAlquilerDto);
    }
    @Get(":id")
    async findOne(@Param("id") id: number) {
        return this.alquilerService.findOne(id);
    }
}
