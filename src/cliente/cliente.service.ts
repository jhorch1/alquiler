import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MessageDto } from 'src/common/message.dto';
import { ClienteEntity } from 'src/entities/clientes/clientes.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ClienteService {
    constructor(
        @InjectRepository(ClienteEntity)
        private readonly _clienteRepository: Repository<ClienteEntity>,
    ) { }
    async crearCliente(cliente: ClienteEntity): Promise<MessageDto> {
        const nuevoCliente = this._clienteRepository.create(cliente);
        await this._clienteRepository.save(nuevoCliente);
        return new MessageDto('Cliente creado correctamente');
    }
    async obtenerClientes(): Promise<ClienteEntity[]> {
        return await this._clienteRepository
        .find();
    }
    async eliminarCliente(id: number): Promise<void> {
        await this._clienteRepository.delete(id);
    }
}
