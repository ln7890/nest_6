import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Prisma } from 'generated/prisma';
import { PrismaService } from 'src/db/prisma.service';

@Injectable()
export class PostService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreatePostDto) {
    const posts = await this.prisma.post.create({
      data,
    });
    return posts;
  }

  async findAll() {
    const posts = await this.prisma.post.findMany({
      include: { author: true },
    });
    return posts;
  }

  async findOne(id: number) {
    const post = await this.prisma.post.findUnique({
      include: { author: true },
      where: { id },
    });
    return post;
  }

  async update(id: number, data: UpdatePostDto) {
    const newPost = await this.prisma.post.update({ data, where: { id } });
    return newPost;
  }

  async remove(id: number) {
    await this.prisma.post.delete({ where: { id } });
    return { message: 'Removed' };
  }
}
