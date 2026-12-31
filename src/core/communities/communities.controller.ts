import { Body, Controller, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { CommunitiesService } from './communities.service.js';
import type { Community } from './community.type.js';

@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(@Body() body: Omit<Community, 'id' | 'createdAt'>) {
    return this.communitiesService.create(body);
  }
}