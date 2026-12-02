import { EntityStatus } from "./entity.types"

// прибираємо системні поля
export type CreateDto<T> = Omit<T, "id" | "createdAt" | "updatedAt">

// всі поля необов'язкові
export type UpdateDto<T> = Partial<CreateDto<T>>

// коротка інформація про товар
export type EntitySummary<T extends { id: string; title: string; price: number }> = Pick<
    T,
    "id" | "title" | "price"
>

// скільки товарів з кожним статусом
export type EntityAnalytics<T> = Record<EntityStatus, number>
