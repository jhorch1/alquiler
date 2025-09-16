import { Module } from '@nestjs/common';
import { AlquilerService } from './alquiler.service';
import { AlquilerController } from './alquiler.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlquilerEntity } from 'src/entities/alquiler/alquiler.entity';
import { ClienteEntity } from 'src/entities/clientes/clientes.entity';
import { VehiculoEntity } from 'src/entities/vehiculos/vehiculos.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([AlquilerEntity, ClienteEntity, VehiculoEntity])
],
  providers: [AlquilerService],
  controllers: [AlquilerController]
})
export class AlquilerModule {}
