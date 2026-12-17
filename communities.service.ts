import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.type';
import { CreateCommunityDto } from './dto/create-community.dto';

@Injectable()
export class CommunitiesService {
  // Temporary storage for Week 1. MongoDB will replace this in a later week.
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search?.trim()) {
      return [...this.communities];
    }

    const term = search.trim().toLowerCase();
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(term),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);

    if (!community) {
      throw new NotFoundException(`Community with ID "${id}" was not found`);
    }

    return community;
  }

  create(dto: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      createdAt: new Date(),
    };

    this.communities.push(community);
    return community;
  }
}
