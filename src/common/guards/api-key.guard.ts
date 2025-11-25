import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  private readonly allowedKeys: string[];

  constructor(private readonly configService: ConfigService) {
    this.allowedKeys = this.configService.get<string[]>('allowedApiKeys');
  }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const apiKey = request.query.api_key as string;

    if (!apiKey) {
      throw new UnauthorizedException('API key is required');
    }
    if (!this.allowedKeys || !this.allowedKeys.includes(apiKey)) {
      throw new UnauthorizedException('Invalid API key');
    }

    delete request.query.api_key;

    return true;
  }
}
