
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ProjectEntity } from './entities/project.entity/project.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(ProjectEntity)
    private readonly projectsRepository: Repository<ProjectEntity>,
  ) {}

  async findAll(): Promise<ProjectEntity[]> {
    return this.projectsRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<ProjectEntity> {
    const project = await this.projectsRepository.findOne({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async create(data: {
    name: string;
    description: string;
    status: string;
    progress: number;
    deadline: string;
    members: number;
    agent: string;
  }): Promise<ProjectEntity> {
    const project = this.projectsRepository.create(data);
    return this.projectsRepository.save(project);
  }

  async update(
    id: number,
    data: Partial<ProjectEntity>,
  ): Promise<ProjectEntity> {
    const project = await this.findOne(id);
    Object.assign(project, data);
    return this.projectsRepository.save(project);
  }

  async remove(id: number): Promise<void> {
    const project = await this.findOne(id);
    await this.projectsRepository.remove(project);
  }
}
