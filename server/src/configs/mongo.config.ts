import { ConfigService } from '@nestjs/config';
import { MongooseModuleOptions } from '@nestjs/mongoose';

// Интерфей для получания данных подключения к ДБ
interface MongoConnectInfo {
  login: string;
  password: string;
  host: string;
  dbName: string;
  port: number;
  authSource: string;
}

export const getMongoConfig = (
  configService: ConfigService,
): MongooseModuleOptions => {
  // 1. Получаем данные подключения
  const connectInfo = getMongoConnectInfo(configService);
  // 2. Собираем URI из данных подключения
  const uri = buildConnectMongoURI(connectInfo);

  return {
    uri,
    // connectTimeoutMS: 10000,
    // socketTimeoutMS: 45000,
    // serverSelectionTimeoutMS: 10000,
    // retryWrites: true,
    // retryReads: true,
    // maxPoolSize: 10, // Максимальное количество соединений
    // minPoolSize: 2,
  };
};

/**
 * Получаем информацию о подключении к MongoDB
 * @param configService
 * @returns
 */
const getMongoConnectInfo = (
  configService: ConfigService,
): MongoConnectInfo => {
  // Получаем значения из .env
  const login = configService.getOrThrow<string>('MONGO_USERNAME');
  const password = configService.getOrThrow<string>('MONGO_PASSWORD');
  const host = configService.getOrThrow<string>('MONGO_HOST');
  const dbName = configService.getOrThrow<string>('MONGO_DATABASE');
  const port = configService.getOrThrow<string>('MONGO_PORT');
  const authSource = configService.get<string>('MONGO_AUTH_SOURCE') || 'admin';

  // Валидация порта
  const portNumber = parseInt(port, 10);
  if (isNaN(portNumber)) {
    throw new Error(`❌ MONGO_PORT должен быть числом, получено: ${port}`);
  }

  // Теперь TypeScript знает, что все значения точно string (не undefined)
  return {
    login,
    password,
    host,
    dbName,
    port: portNumber,
    authSource,
  };
};

/**
 * Собираем строку
 * @param connectInfo
 * @returns
 */
const buildConnectMongoURI = (connectInfo: MongoConnectInfo): string => {
  const { login, password, host, dbName, port, authSource } = connectInfo;

  return `mongodb://${login}:${encodeURIComponent(password)}@${host}:${port}/${dbName}?authSource=${authSource}`;
};
