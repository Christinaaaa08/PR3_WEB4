import { BaseEntity } from "../types/entity.types"
import { IRepository } from "../types/repository.types"
import { UpdateDto } from "../types/dto.types"

export class InMemoryRepository<T extends BaseEntity> implements IRepository<T> {
    protected items: T[] = []

    create(item: T): T {
        this.items.push(item)
        return item
    }

    findById(id: string): T | null {
        const item = this.items.find(i => i.id === id)
        if (!item) {
            return null
        }
        return item
    }

    findAll(): T[] {
        return this.items
    }

    update(id: string, patch: UpdateDto<T>): T | null {
        const index = this.items.findIndex(i => i.id === id)
        if (index === -1) {
            return null
        }

        const old = this.items[index]
        // id і createdAt залишаємо старі, updatedAt оновлюємо
        const updated: T = {
            ...old,
            ...patch,
            id: old.id,
            createdAt: old.createdAt,
            updatedAt: new Date()
        }
        this.items[index] = updated
        return updated
    }

    deleteById(id: string): boolean {
        const index = this.items.findIndex(i => i.id === id)
        if (index === -1) {
            return false
        }
        this.items.splice(index, 1)
        return true
    }
}
