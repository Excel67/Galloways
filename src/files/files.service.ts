import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class FilesService {
  private s3 = new S3Client({
    region: 'auto',
    endpoint: process.env.S3_ENDPOINT,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY!,
      secretAccessKey: process.env.S3_SECRET_KEY!,
    },
    forcePathStyle: true,
  });
  private bucket = process.env.S3_BUCKET!;

  async uploadFile(file: Express.Multer.File) {
    const key = uuidv4() + '-' + file.originalname;
    try {
      await this.s3.send(
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: key,
          Body: file.buffer,
          ContentType: file.mimetype,
        }),
      );
      return { key, url: `${process.env.S3_ENDPOINT}/${this.bucket}/${key}` };
    } catch {
      throw new InternalServerErrorException('Upload failed');
    }
  }

  async getPresignedUrl(filename: string) {
    const key = uuidv4() + '-' + filename;
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });
    const url = await getSignedUrl(this.s3, command, { expiresIn: 300 });
    return { key, url };
  }
}
