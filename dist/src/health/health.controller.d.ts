import { HealthCheckService, TypeOrmHealthIndicator } from '@nestjs/terminus';
export declare class HealthController {
    private health;
    private db;
    constructor(health: HealthCheckService, db: TypeOrmHealthIndicator);
    check(): Promise<import("@nestjs/terminus").HealthCheckResult<import("@nestjs/terminus").HealthIndicatorResult<string, import("@nestjs/terminus").HealthIndicatorStatus, Record<string, any>> & {
        database: {
            status: import("@nestjs/terminus").HealthIndicatorStatus.DOWN | import("@nestjs/terminus").HealthIndicatorStatus.DEGRADED;
            message: string;
            responseTime: number;
            cachedResponse?: true;
        } & {
            code?: string | number;
        };
    }, Partial<import("@nestjs/terminus").HealthIndicatorResult<string, import("@nestjs/terminus").HealthIndicatorStatus, Record<string, any>> & {
        database: {
            status: import("@nestjs/terminus").HealthIndicatorStatus.DOWN | import("@nestjs/terminus").HealthIndicatorStatus.DEGRADED;
            message: string;
            responseTime: number;
            cachedResponse?: true;
        } & {
            code?: string | number;
        };
    }>, Partial<import("@nestjs/terminus").HealthIndicatorResult<string, import("@nestjs/terminus").HealthIndicatorStatus, Record<string, any>> & {
        database: {
            status: import("@nestjs/terminus").HealthIndicatorStatus.DOWN | import("@nestjs/terminus").HealthIndicatorStatus.DEGRADED;
            message: string;
            responseTime: number;
            cachedResponse?: true;
        } & {
            code?: string | number;
        };
    }>>>;
}
