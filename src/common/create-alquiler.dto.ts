import { IsDateString, IsInt } from "class-validator";

export class CreateAlquilerDto {
    @IsInt()
    cli_id: number;

    @IsInt()
    veh_id: number;

    @IsDateString()
    alq_fecha_inicio: string;

    @IsDateString()
    alq_fecha_fin: string;
}
