import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Categoria } from "../entities/categoria.entity";
import { ILike, Repository } from "typeorm";

@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>,
    ) { }

      async create(categoria: Categoria): Promise<Categoria> {
    return await this.categoriaRepository.save(categoria);
  }

    async findAll(): Promise<Categoria[]> {
        return await this.categoriaRepository.find();
    }

    async findById(id: number): Promise<Categoria> {
        const categoria = await this.categoriaRepository.findOne({
            where: { id }
        });
        if (!categoria) {
            throw new Error(`Categoria com id ${id} não encontrada`);
        }
        return categoria;
    }

    async findByNome(nome: string): Promise<Categoria[]> {
        return await this.categoriaRepository.find({
            where: { nome: ILike(`%${nome}%`) }
        });
    }

    async update(id: number, categoria: Categoria): Promise<Categoria> {
        const buscarCategoria = await this.findById(id);
        if (!buscarCategoria) {
            throw new Error(`Categoria com id ${id} não encontrada`)
        }
        await this.categoriaRepository.update(id, categoria);
        return await this.findById(id);
    }

    async delete(id: number): Promise<void> {
        const buscarCategoria = await this.findById(id);
        if (!buscarCategoria) {
            throw new Error(`Categoria com id ${id} não encontrada`)
        }
        await this.categoriaRepository.delete(id);
    }

}