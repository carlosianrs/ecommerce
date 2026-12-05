import { CanActivate, ExecutionContext, Injectable, Logger, ParseUUIDPipe, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Request } from "express";
import { keysToken } from "src/config/settings.config";
import { UserRepository } from "src/infra/database/repositories/user.repository";

export enum Method {
  POST = 'create',
  GET = 'read',
  PATCH = 'update',
  DELETE = 'delete',
}

@Injectable()
export class AtGuard implements CanActivate {
  constructor (
    private readonly jwtService: JwtService,
    private readonly userRepository: UserRepository,
  ) {}

  private readonly logger = new Logger(AtGuard.name)

  private getTokenHeader(request: Request): string | undefined {
    const [ type, token ] = request.headers.authorization?.split(' ') || [];
    return type === "Bearer" ? token : undefined;
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.getTokenHeader(request);
    if (!token) throw new UnauthorizedException("Token inválido.")

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        publicKey: keysToken.at_public_key,
        algorithms: ['RS256']
      })
      request['user'] = payload;
    } catch (err) {
      this.logger.error(err)
      throw new UnauthorizedException("Token expirado.")
    }

    const userExisting = await this.userRepository.findByEmail(request['user']?.email);
    if (!userExisting) throw new UnauthorizedException("Usuário inválido");

    const { Role, ...user } = userExisting;
    const controllerName = context.getClass().name?.replace('Controller', '')?.toLocaleLowerCase()

    if (Role.name != 'Administrador') {
      const permission = Role.Permissions.find(p => p.name == controllerName);

      if (!permission) throw new UnauthorizedException(`Usuário ${user.username} sem acesso ao módulo de '${controllerName}'`)
      if (!(request?.method && Method[request?.method] && permission[Method[request?.method]]))
        throw new UnauthorizedException(`Usuário ${user.username} sem acesso ao método '${request.method}' do módulo de '${controllerName}'`)
    }

    request['user'] = user;

    return true;
  }
}