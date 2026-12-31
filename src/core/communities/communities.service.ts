import { Injectable, NotFoundException } from '@nestjs/common';
import type { Community } from './community.type.js';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [
    { id: 1, name: 'Nairobi Coders', description: 'Tech meetups', type: 'public', createdAt: new Date() },
    { id: 2, name: 'Green Farmers', description: 'Farming tips', type: 'public', createdAt: new Date() },
  ];

  findAll(search?: string): Community[] {
    if (!search) return this.communities;
    return this.communities.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: number): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) throw new NotFoundException(`Community ${id} not found`);
    return community;
  }

  create(data: Omit<Community, 'id' | 'createdAt'>): Community {
    const community = { ...data, id: this.communities.length + 1, createdAt: new Date() };
    this.communities.push(community);
    return community;
  }
}