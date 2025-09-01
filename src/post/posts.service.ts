import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PostEntity } from './post.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NewPostDTO } from './NewPostDTO';

@Injectable()
export class PostsService {
  private readonly logger: Logger = new Logger(PostsService.name);
  constructor(
    @InjectRepository(PostEntity)
    private readonly postRepository: Repository<PostEntity>,
  ) {}

  async createNewPost(post: NewPostDTO): Promise<PostEntity> {
    const newPost = this.postRepository.create(post);
    return this.postRepository.save(newPost);
  }

  async getAllPost(): Promise<PostEntity[]> {
    return this.postRepository.find();
  }

  async getPostById(id: number): Promise<PostEntity | null> {
    return this.postRepository.findOneBy({
      id,
    });
  }

  async deletePost(id: number): Promise<{ message: string }> {
    const postToDelete = await this.getPostById(id);
    if (!postToDelete) {
      throw new NotFoundException(`Post with id ${id} not found`);
    }
    await this.postRepository.remove(postToDelete);
    return { message: `Post deleted successfully` };
  }

  async updatePost(
    id: number,
    post: Partial<NewPostDTO>,
  ): Promise<{ message: string }> {
    const postToUpdate = await this.getPostById(id);
    if (!postToUpdate) {
      throw new NotFoundException(`Post with id ${id} not found`);
    }
    this.logger.log(post);
    await this.postRepository.update(id, {
      ...postToUpdate,
      ...post,
      updatedAt: new Date(),
    });

    return { message: `Post updated successfully` };
  }
}
