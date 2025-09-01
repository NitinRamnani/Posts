/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, MaxLength, MinLength } from 'class-validator';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({
  name: 'post',
})
export class PostEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @IsString({ message: `Post title should be string` })
  @MinLength(3, { message: `Post title should have minimum 3 characters` })
  @MaxLength(50, { message: `Post title can be maximum 50 characters long` })
  @Column()
  title: string;

  @IsString({ message: `Post content should be string` })
  @MinLength(10, { message: `Post content should have minimum 10 characters` })
  @MaxLength(200, {
    message: `Post content can be maximum 200 characters long`,
  })
  @Column()
  content: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
