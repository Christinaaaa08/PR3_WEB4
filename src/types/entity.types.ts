export enum EntityStatus {
    Active = "ACTIVE",
    Archived = "ARCHIVED",
    Draft = "DRAFT"
}

export interface BaseEntity {
    id: string
    createdAt: Date
    updatedAt: Date
}

// варіант 6 - будматеріали
export interface ConstructionEntity extends BaseEntity {
    title: string
    price: number
    unitOfMeasure: "kg" | "m2" | "m3"
    weightPerUnitKg: number
    isHeavyCargo: boolean
    status: EntityStatus
}
