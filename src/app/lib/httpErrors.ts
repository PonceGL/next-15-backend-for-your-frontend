/**
 * Clase base para todos los errores HTTP personalizados.
 */
export class HttpError extends Error {
  public readonly statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, HttpError.prototype);
  }
}

/**
 * Excepción para errores 404 (No Encontrado).
 */
export class NotFoundException extends HttpError {
  constructor(message: string = 'Recurso no encontrado') {
    super(404, message);
    Object.setPrototypeOf(this, NotFoundException.prototype);
  }
}

/**
 * Excepción para errores 500 (Error Interno del Servidor).
 */
export class InternalServerErrorException extends HttpError {
  constructor(message: string = 'Error interno del servidor') {
    super(500, message);
    Object.setPrototypeOf(this, InternalServerErrorException.prototype);
  }
}