import mongoose, { Mongoose } from 'mongoose';

// Primero validamos que la variable de entorno exista.
if (!process.env.MONGODB_URI) {
  throw new Error(
    'Por favor, define la variable de entorno MONGODB_URI'
  );
}

const MONGODB_URI = process.env.MONGODB_URI;

// Interfaz para definir la estructura de nuestra conexión en caché.
interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

// Tipamos el objeto global de NodeJS para que TypeScript no se queje.
declare global {
  var mongoose: MongooseCache;
}

// Usamos la caché existente o creamos un objeto nuevo.
// Asignamos un objeto vacío con la estructura esperada si no existe.
let cached: MongooseCache = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

/**
 * Función principal para conectar a la base de datos con Mongoose.
 * Reutiliza la conexión existente si está disponible para optimizar el rendimiento.
 */
async function dbConnect(): Promise<Mongoose> {
  // Si ya tenemos una conexión en caché, la devolvemos.
  if (cached.conn) {
    return cached.conn;
  }

  // Si no hay una promesa de conexión en curso, creamos una.
  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    // La promesa ahora sabe que debe resolverse con un tipo 'Mongoose'.
    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      return mongooseInstance;
    });
  }

  // Esperamos a que la promesa se resuelva y guardamos la conexión.
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    // Si la conexión falla, reseteamos la promesa.
    cached.promise = null;
    throw e;
  }

  // Devolvemos la conexión. TypeScript ahora sabe que cached.conn no puede ser null aquí.
  return cached.conn;
}

// Export nombrado, como lo preferimos.
export { dbConnect };