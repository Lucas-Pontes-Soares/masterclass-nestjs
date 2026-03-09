import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateMemberBody } from './dtos/create-member-body';
import { MembersRepository } from './repositories/members-repository';

@Controller()
export class AppController {
  constructor(
    private membersRepository: MembersRepository
  ){}

  @Post()
  async getHello(@Body() body: CreateMemberBody) {
    const { name, function: memberFunction } = body;

    await this.membersRepository.create(name, memberFunction);
  }
}
