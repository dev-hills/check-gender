import { Injectable, InternalServerErrorException } from '@nestjs/common';
import axios from 'axios';

interface GenderizeResponse {
  name: string;
  gender: string | null;
  probability: number;
  count: number;
}

@Injectable()
export class ClassifyService {
  async classify(name: string) {
    try {
      const response = await axios.get<GenderizeResponse>(
        `https://api.genderize.io?name=${name}`,
      );

      const { gender, probability, count } = response.data;

      if (!gender || count === 0) {
        return {
          status: 'error',
          message: 'No prediction available for the provided name',
        };
      }

      const is_confident = probability >= 0.7 && count >= 100;

      return {
        status: 'success',
        data: {
          name: name.toLowerCase(),
          gender,
          probability,
          sample_size: count,
          is_confident,
          processed_at: new Date().toISOString(),
        },
      };
    } catch {
      throw new InternalServerErrorException({
        status: 'error',
        message: 'Failed to fetch data from external API',
      });
    }
  }
}
