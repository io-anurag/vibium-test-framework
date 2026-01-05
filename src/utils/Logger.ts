import winston from 'winston';
import * as path from 'node:path';
import * as fs from 'node:fs';
import config from '../config/Config';

class Logger {
    private static instance: Logger;
    private readonly logger: winston.Logger;

    private constructor() {
        const logsDir = path.resolve(process.cwd(), 'logs');
        if (!fs.existsSync(logsDir)) {
            fs.mkdirSync(logsDir, { recursive: true });
        }
        this.logger = winston.createLogger({
            level: config.get().logLevel,
            format: winston.format.combine(
                winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                winston.format.errors({ stack: true }),
                winston.format.splat(),
                winston.format.json()
            ),
            defaultMeta: { service: 'vibium-e2e' },
            transports: [
                new winston.transports.Console({
                    format: winston.format.combine(
                        winston.format.colorize(),
                        winston.format.printf(({ level, message, timestamp, ...meta }) => {
                            let metaString = '';
                            if (Object.keys(meta).length > 0 && meta.service !== 'vibium-e2e') {
                                metaString = ` ${JSON.stringify(meta)}`;
                            }
                            return `${timestamp} [${level}]: ${message}${metaString}`;
                        })
                    ),
                }),
                new winston.transports.File({
                    filename: path.join(logsDir, 'test-execution.log'),
                    maxsize: 5242880,
                    maxFiles: 5,
                }),
                new winston.transports.File({
                    filename: path.join(logsDir, 'errors.log'),
                    level: 'error',
                    maxsize: 5242880,
                    maxFiles: 5,
                }),
            ],
        });
    }

    public static getInstance(): Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }

    public debug(message: string, meta?: any): void {
        this.logger.debug(message, meta);
    }

    public info(message: string, meta?: any): void {
        this.logger.info(message, meta);
    }

    public warn(message: string, meta?: any): void {
        this.logger.warn(message, meta);
    }

    public error(message: string, error?: Error | any): void {
        if (error instanceof Error) {
            this.logger.error(message, { error: error.message, stack: error.stack });
        } else {
            this.logger.error(message, error);
        }
    }
}

export default Logger.getInstance();
