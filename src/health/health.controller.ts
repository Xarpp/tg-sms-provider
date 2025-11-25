import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HealthCheck, HealthCheckService, HttpHealthIndicator } from '@nestjs/terminus';
import { SkipThrottle } from '@nestjs/throttler';

@SkipThrottle()
@Controller('health')
export class HealthController {
  private readonly telegramUrl: string;
  private readonly redSmsUrl: string;

  constructor(
    private health: HealthCheckService,
    private http: HttpHealthIndicator,
    private configService: ConfigService,
  ) {
    this.telegramUrl = this.configService.get<string>('telegram.apiUrl');
    this.redSmsUrl = this.configService.get<string>('redSms.apiUrl');
  }

  @Get()
  @HealthCheck()
  check() {
    const checks = [];

    if (this.telegramUrl) {
      checks.push(() =>
        this.http.pingCheck('telegram-gateway', this.telegramUrl, { timeout: 5000 }),
      );
    }

    if (this.redSmsUrl) {
      checks.push(() => this.http.pingCheck('redsms-api', this.redSmsUrl, { timeout: 5000 }));
    }

    return this.health.check(checks);
  }
}
