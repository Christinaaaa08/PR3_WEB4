// декоратор який показує скільки виконувався метод
export function MeasureTime() {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value

        descriptor.value = function (...args: any[]) {
            const start = performance.now()
            const result = originalMethod.apply(this, args)
            const end = performance.now()
            console.log("[timer] " + propertyKey + " виконався за " + (end - start).toFixed(3) + " мс")
            return result
        }

        return descriptor
    }
}
