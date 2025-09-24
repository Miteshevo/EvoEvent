import { Expose } from 'class-transformer';

export class ResponseEventDto {
  id: number;
  name: string;
  date: Date;
  category: any;

  @Expose()
  get imageUrl(): string {
    return this.image ? `http://localhost:3000/uploads/${this.image}` : '';
  }

  image: string;
}
