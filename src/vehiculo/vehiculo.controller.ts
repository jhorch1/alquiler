import { Body, Controller, Param, Patch, Put } from '@nestjs/common';
import { VehiculoService } from './vehiculo.service';
import { VehiculoEntity } from 'src/entities/vehiculos/vehiculos.entity';

@Controller('vehiculo')
export class VehiculoController {
    constructor(
        private readonly _vehiculoService: VehiculoService,
    ) { }
    @Put(':id')
    async update(
        @Param('id') id: number,
        @Body() updateData: Partial<VehiculoEntity>,
    ) {
        return this._vehiculoService.update(id, updateData);
    }
}
