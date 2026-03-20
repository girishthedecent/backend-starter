/**
 * @file app.error.ts
 */

/**
 * Interface representing a custom application error.
 */
export interface AppError extends Error {
    statusCode: number;
}

class BaseAppError extends Error implements AppError {
    statusCode: number;

    constructor(message: string, statusCode: number, name: string) {
        super(message);
        this.statusCode = statusCode;
        this.name = name;
        Object.setPrototypeOf(this, new.target.prototype);
        Error.captureStackTrace?.(this, new.target);
    }
}

export class InternalServerError extends BaseAppError {
    constructor(message: string) {
        super(message, 500, "InternalServerError");
    }
}

export class BadRequestError extends BaseAppError {
    constructor(message: string) {
        super(message, 400, "BadRequestError");
    }
}

export class NotFoundError extends BaseAppError {
    constructor(message: string) {
        super(message, 404, "NotFoundError");
    }
}

export class UnauthorizedError extends BaseAppError {
    constructor(message: string) {
        super(message, 401, "UnauthorizedError");
    }
}

export class ForbiddenError extends BaseAppError {
    constructor(message: string) {
        super(message, 403, "ForbiddenError");
    }
}

export class ConflictError extends BaseAppError {
    constructor(message: string) {
        super(message, 409, "ConflictError");
    }
}

export class NotImplementedError extends BaseAppError {
    constructor(message: string) {
        super(message, 501, "NotImplementedError");
    }
}
