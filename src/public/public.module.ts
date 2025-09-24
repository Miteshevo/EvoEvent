import { Module } from '@nestjs/common';
import { PublicService } from './public.service';
import { PublicController } from './public.controller';
import { EventModule } from 'src/event/event.module';

@Module({
  controllers: [PublicController],
  providers: [PublicService],
  imports: [EventModule],
})
export class PublicModule {}
