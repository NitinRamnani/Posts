import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { PostEntity } from './post.entity';
import { PostsService } from './posts.service';
import { NewPostDTO } from './NewPostDTO';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  createNewPost(@Body() post: NewPostDTO) {
    return this.postsService.createNewPost(post);
  }

  @Get()
  getAllPosts(): Promise<PostEntity[]> {
    return this.postsService.getAllPost();
  }

  @Get(':id')
  getPostById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PostEntity | null> {
    return this.postsService.getPostById(id);
  }

  @Delete(':id')
  deletePost(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ message: string }> {
    return this.postsService.deletePost(id);
  }

  @Put(':id')
  updatePost(
    @Param('id', ParseIntPipe) id: number,
    @Body() post: Partial<NewPostDTO>,
  ): Promise<{ message: string }> {
    return this.postsService.updatePost(id, post);
  }
}
