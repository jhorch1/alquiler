import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateAlquilerDto } from "src/common/create-alquiler.dto";
import { AlquilerEntity } from "src/entities/alquiler/alquiler.entity";
import { ClienteEntity } from "src/entities/clientes/clientes.entity";
import { VehiculoEntity } from "src/entities/vehiculos/vehiculos.entity";
import { Repository } from "typeorm";


@Injectable()
export class AlquilerService {
    constructor(
        @InjectRepository(AlquilerEntity)
        private readonly alquilerRepository: Repository<AlquilerEntity>,
        @InjectRepository(ClienteEntity)
        private readonly clienteRepository: Repository<ClienteEntity>,
        @InjectRepository(VehiculoEntity)
        private readonly vehiculoRepository: Repository<VehiculoEntity>
    ) {}

    async create(createAlquilerDto: CreateAlquilerDto) {
        const { cli_id, veh_id, alq_fecha_inicio, alq_fecha_fin } = createAlquilerDto;
        const cliente = await this.clienteRepository.findOne({ where: { cli_id } });
        const vehiculo = await this.vehiculoRepository.findOne({ where: { veh_id } });
        if (!cliente || !vehiculo) {
            throw new Error("Cliente o vehículo no encontrado");
        }
        const nuevoAlquiler = this.alquilerRepository.create({
            cliente,
            vehiculo,
            alq_fecha_inicio,
            alq_fecha_fin,
        });
        return this.alquilerRepository.save(nuevoAlquiler);
    }
    async findOne(id: number) {
        const alquiler = await this.alquilerRepository.findOne({
            where: { alq_id: id },
            relations: ["cliente", "vehiculo"],
        });
        if (!alquiler) {
            throw new NotFoundException(`Alquiler con ID ${id} no encontrado`);
        }
        return alquiler;
    }
}
