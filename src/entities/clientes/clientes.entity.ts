import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { AlquilerEntity } from "../alquiler/alquiler.entity";


@Entity ({name: 'clientes'})
export class ClienteEntity {
    @PrimaryGeneratedColumn()
    cli_id: number;

    @Column({ type: 'varchar', length: 20, nullable: false })
    cli_nombre: string

    @Column({ type: 'varchar', length: 20, nullable: false, unique: true })
    cli_email: string

    @Column({ nullable: false })
    cli_telefono: number

    @OneToMany(() => AlquilerEntity, alquiler => alquiler.cliente)
    alquileres: AlquilerEntity[];
}