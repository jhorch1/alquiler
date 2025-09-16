import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post} from '@nestjs/common';
import { ClienteService } from './cliente.service';

@Controller('cliente')
export class ClienteController {
    constructor(
        private readonly _clienteService: ClienteService,
    ) { }
    @Post()
    async crearCliente(@Body() cliente: any) {
        return await this._clienteService.crearCliente(cliente);
    }
    @Get()
    async obtenerClientes() {
        return await this._clienteService.obtenerClientes();
    }
    @Delete(':id')
    async eliminarCliente(@Param('id', ParseIntPipe) id: number) {
        return await this._clienteService.eliminarCliente(id);
    }
    
}
