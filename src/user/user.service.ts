import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/db/prisma.service';
import { Prisma } from 'generated/prisma';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateUserDto) {
    const newUser = await this.prisma.user.create({ data });
    return newUser;
  }

  async findAll() {
    const users = await this.prisma.user.findMany({
      include: {
        posts: true,
      },
    });
    return users;
  }

  async findOne(id: number) {
    const userById = await this.prisma.user.findUnique({ where: { id: id } });
    return userById;
  }

  async update(id: number, data: Prisma.UserUpdateInput) {
    const user = await this.prisma.user.update({
      data,
      where: { id },
    });
    return user;
  }

  async remove(id: number) {
    await this.prisma.user.delete({ where: { id } });
    return { message: `Deleted` };
  }
}
