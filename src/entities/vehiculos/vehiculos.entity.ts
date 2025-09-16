import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { AlquilerEntity } from "../alquiler/alquiler.entity";


@Entity ({name: 'vehiculos'})
export class VehiculoEntity {
    @PrimaryGeneratedColumn()
    veh_id: number;

    @Column( {type: 'varchar', length: 20, nullable: false} )
    veh_marca: string;

    @Column({ type: "varchar", length: 20, nullable: false })
    veh_modelo: string;

    @Column({ type: "int", nullable: false })
    veh_anio: number;

    @Column({ type: "varchar", length: 20, nullable: false, unique: true })
    veh_matricula: string;

    @OneToMany(() => AlquilerEntity, alquiler => alquiler.vehiculo)
    alquileres: AlquilerEntity[];
}