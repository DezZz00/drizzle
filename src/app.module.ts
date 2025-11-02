import { Module } from '@nestjs/common';
import { UserModule } from './core/user/user.module';
import { DrizzleModule } from './db/db.module';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [DrizzleModule, UserModule,  ConfigModule.forRoot({
      isGlobal: true,
    }),],
  controllers: [],
  providers: [],
})
export class AppModule {}
