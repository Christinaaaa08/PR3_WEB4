import { ConstructionEntity, EntityStatus } from "./types/entity.types"
import { CreateDto, UpdateDto, EntitySummary } from "./types/dto.types"
import { ApiResponse } from "./types/api.types"
import { ConstructionRepository } from "./repositories/construction.repository"

const repo = new ConstructionRepository()

console.log("--- Створення матеріалів ---")

const brickData: CreateDto<ConstructionEntity> = {
    title: "Цегла облицювальна М-175",
    price: 16,
    unitOfMeasure: "kg",
    weightPerUnitKg: 2.4,
    isHeavyCargo: true,
    status: EntityStatus.Active
}

const drywallData: CreateDto<ConstructionEntity> = {
    title: "Гіпсокартон вологостійкий 12.5 мм",
    price: 148,
    unitOfMeasure: "m2",
    weightPerUnitKg: 8.5,
    isHeavyCargo: false,
    status: EntityStatus.Draft
}

const gravelData: CreateDto<ConstructionEntity> = {
    title: "Щебінь гранітний фр. 5-20",
    price: 980,
    unitOfMeasure: "m3",
    weightPerUnitKg: 1400,
    isHeavyCargo: true,
    status: EntityStatus.Active
}

const now = new Date()
repo.create({ ...brickData, id: "mat-1", createdAt: now, updatedAt: now })
repo.create({ ...drywallData, id: "mat-2", createdAt: now, updatedAt: now })
repo.create({ ...gravelData, id: "mat-3", createdAt: now, updatedAt: now })

console.log("Всього матеріалів: " + repo.findAll().length)
console.log("Знайдено по id mat-1:", repo.findById("mat-1")?.title)

console.log("\n--- Оновлення ---")
const patch: UpdateDto<ConstructionEntity> = {
    price: 159,
    status: EntityStatus.Active
}
console.log(repo.update("mat-2", patch))

console.log("\n--- Важкі вантажі ---")
const heavy = repo.findHeavyCargo()
for (const m of heavy) {
    console.log("- " + m.title)
}

console.log("\n--- Дешевші за 200 грн ---")
console.log(repo.findByMaxPrice(200).map(m => m.title))

console.log("\n--- Короткий список ---")
const summaries: EntitySummary<ConstructionEntity>[] = []
for (const m of repo.findAll()) {
    summaries.push({ id: m.id, title: m.title, price: m.price })
}
console.log(summaries)

console.log("\n--- Аналітика ---")
const response: ApiResponse<ReturnType<typeof repo.getAnalytics>> = {
    success: true,
    data: repo.getAnalytics(),
    timestamp: new Date(),
    meta: { total: repo.findAll().length }
}
console.log(response)

console.log("\n--- Видалення ---")
console.log("Видалено mat-3: " + repo.deleteById("mat-3"))
console.log("Видалено mat-99: " + repo.deleteById("mat-99"))
