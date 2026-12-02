import { ConstructionEntity, EntityStatus } from "../types/entity.types"
import { EntityAnalytics } from "../types/dto.types"
import { InMemoryRepository } from "./in-memory.repository"
import { MeasureTime } from "../decorators/measure-time.decorator"

export class ConstructionRepository extends InMemoryRepository<ConstructionEntity> {
    @MeasureTime()
    findByMaxPrice(maxPrice: number): ConstructionEntity[] {
        return this.items.filter(item => item.price <= maxPrice)
    }

    @MeasureTime()
    findHeavyCargo(): ConstructionEntity[] {
        return this.items.filter(item => item.isHeavyCargo)
    }

    @MeasureTime()
    getAnalytics(): EntityAnalytics<ConstructionEntity> {
        const result: EntityAnalytics<ConstructionEntity> = {
            [EntityStatus.Active]: 0,
            [EntityStatus.Archived]: 0,
            [EntityStatus.Draft]: 0
        }

        for (const item of this.items) {
            result[item.status]++
        }
        return result
    }
}
