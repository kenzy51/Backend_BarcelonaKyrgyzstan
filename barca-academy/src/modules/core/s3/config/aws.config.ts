import * as AWS from 'aws-sdk';
import process from 'process';

AWS.config.update({
  accessKeyId: process.env.S3_ACCESS_KEY,
  secretAccessKey: process.env.S3_ACCESS_SECRET_KEY,
});

export const s3 = new AWS.S3();
