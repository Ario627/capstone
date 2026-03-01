import { ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsInt, IsOptional, Max, Min } from "class-validator";
import { PAGINATION_DEFAULTS } from "../constants";

export class PaginationDto {
    @ApiPropertyOptional({default: 1, minimum: 1})
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page: number = PAGINATION_DEFAULTS.PAGE;

    @ApiPropertyOptional({ default: 20, minimum: 1, maximum: 100 })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(PAGINATION_DEFAULTS.MAX_LIMIT)
    limit: number = PAGINATION_DEFAULTS.LIMIT;

    get skip(): number {
        return (this.page - 1) * this.limit;
    }
}