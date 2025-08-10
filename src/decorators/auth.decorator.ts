import { applyDecorators, SetMetadata, UseGuards } from "@nestjs/common";
import { ApiBearerAuth } from "@nestjs/swagger";
import { Role } from "src/auth/auth.enum";
import { JwtAuthGuard } from "src/guards/auth.guard";
import { RolesGuard } from "src/guards/roles.guard";


export const Auth=(...roles:Role[])=>{
    return applyDecorators(
      SetMetadata('roles',roles),
      UseGuards(JwtAuthGuard,RolesGuard),
       ApiBearerAuth(),
    )
}