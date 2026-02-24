import { ForbiddenException, Injectable, NotAcceptableException, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { SignInDto, SignUpDto } from "./dto/auth.dto";
import * as bcrypt from 'bcrypt';
import { UserRepository } from "src/infra/database/repositories/user.repository";
import { modelUser } from "./mappers/auth.mapper";
import { keysToken } from "src/config/settings.config";

@Injectable()
export class AuthService {
  constructor (
    private readonly jwtService: JwtService,
    private readonly userRepository: UserRepository,
  ) {}

  private readonly expires_token = 3600;

  async signIn(params: SignInDto) {
    const user = await this.userRepository.findByEmail(params.email)

    if (!user) throw new ForbiddenException("Email/Senha incorretos");

    const comparePass = await bcrypt.compare(params.password, user.password)
    if (!comparePass) throw new ForbiddenException("Email/Senha incorretos");

    const token = await this.generateTokens(params.email);

    await this.saveTokens(user.email, token.refresh_token)

    return token;
  }

  async signUp(params: SignUpDto) {
    const userExisting = await this.userRepository.findByEmail(params.email)

    if (userExisting) throw new NotAcceptableException("Email está sendo utilizado por outra conta");

    const hashPassword = await bcrypt.hash(params.password, 10)
    
    const model = modelUser(params, hashPassword);
    const user = await this.userRepository.create(model)

    const token = await this.generateTokens(params.email);

    await this.saveTokens(user.email, token.refresh_token)

    return token;
  }

  async logout(email: string) {
    await this.userRepository.update(email, { refresh_token: null })

    return { message: "Usuário deslogado com sucesso."}
  }

  async refreshToken(email: string, rt: string) {
    const user = await this.userRepository.findByEmail(email)
    console.log(email)
    console.log(rt)

    if (!user || !user.refresh_token) throw new UnauthorizedException("Usuário sem acesso")
    
    const compareToken = await bcrypt.compare(rt, user.refresh_token);
    if (!compareToken) throw new UnauthorizedException("Usuário sem acesso")

    const token = await this.generateTokens(user?.username);

    await this.saveTokens(user.email, token.refresh_token)

    return token;
  }

  async generateTokens(email: string) {
    const payload = { email };

    const accessToken = await this.jwtService.signAsync(payload, {
      privateKey: keysToken.at_private_key,
      algorithm: 'RS256',
      expiresIn: this.expires_token,
    })

    const refreshToken = await this.jwtService.signAsync(payload, {
      privateKey: keysToken.rt_private_key,
      algorithm: 'RS256',
      expiresIn: this.expires_token,
    })

    const currentDate = new Date()
    currentDate.setHours(currentDate.getHours() - 3)

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      expires_in: new Date(currentDate.getTime() + this.expires_token * 1000)
    }
  }
  
  async saveTokens(email: string, refreshToken: string) {
    const hash = await bcrypt.hash(refreshToken, 10)

    await this.userRepository.update(email, { refresh_token: hash })
  }
}