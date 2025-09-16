import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ClienteEntity } from "../clientes/clientes.entity";
import { VehiculoEntity } from "../vehiculos/vehiculos.entity";


@Entity({ name: 'alquiler' })
export class AlquilerEntity {
    @PrimaryGeneratedColumn()
    alq_id: number;

    @ManyToOne(type => ClienteEntity, cliente => cliente.alquileres)
    @JoinColumn({ name: 'cli_id' })
    cliente: ClienteEntity;

    @ManyToOne(type => VehiculoEntity, vehiculo => vehiculo.alquileres)
    @JoinColumn({ name: 'veh_id' })
    vehiculo: VehiculoEntity;

    @Column({ type: 'date', nullable: false })
    alq_fecha_inicio: Date;

    @Column({ type: 'date', nullable: false })
    alq_fecha_fin: Date;

}