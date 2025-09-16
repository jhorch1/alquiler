import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { VehiculoEntity } from 'src/entities/vehiculos/vehiculos.entity';
import { Repository } from 'typeorm';

@Injectable()
export class VehiculoService {
    constructor(
        @InjectRepository(VehiculoEntity)
        private readonly _vehiculoRepository: Repository<VehiculoEntity>,
    ) { }
    async update(id: number, updateData: Partial<VehiculoEntity>) {
        const vehiculo = await this._vehiculoRepository.findOne({ where: { veh_id: id } });
        if (!vehiculo) {
            throw new NotFoundException(`Vehículo con id ${id} no encontrado`);
        }
        Object.assign(vehiculo, updateData);
        return await this._vehiculoRepository.save(vehiculo);
    }
    
}
